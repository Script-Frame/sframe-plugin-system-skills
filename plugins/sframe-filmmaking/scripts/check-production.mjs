import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { readFileSync } from "node:fs";

function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function text(value, field) {
  requireValue(typeof value === "string" && value.trim(), "Missing " + field);
  return value;
}

function unique(values, label) {
  requireValue(Array.isArray(values), "Expected an array for " + label);
  const ids = new Set();
  for (const value of values) {
    text(value, label);
    requireValue(!ids.has(value), label + " repeats " + value);
    ids.add(value);
  }
  return ids;
}

function checkBoundary(states, active, label) {
  requireValue(states && typeof states === "object" && !Array.isArray(states), "Invalid " + label);
  for (const [id, state] of Object.entries(states)) {
    requireValue(active.has(id), label + " references inactive asset " + id);
    text(state, label + "." + id);
  }
}

function checkScript(plan, directory, review) {
  const film_id = text(plan.film_id, "film_id");
  const script = plan.script;
  requireValue(Number.isSafeInteger(script?.revision) && script.revision > 0, "Missing script revision");
  requireValue(["draft", "review", "revision", "approved", "locked"].includes(script.status), "Invalid script status");
  const screenplay = text(readFileSync(join(directory, "screenplay.md"), "utf8"), "screenplay.md");
  text(readFileSync(join(directory, "retention-analysis.md"), "utf8"), "retention-analysis.md");
  const sha256 = createHash("sha256").update(screenplay).digest("hex");
  if (!review) {
    requireValue(["approved", "locked"].includes(script.status), "Script awaiting user approval");
    requireValue(script.approval?.revision === script.revision, "Approval revision mismatch");
    requireValue(script.approval.sha256 === sha256, "Screenplay changed since approval");
    text(script.approval.evidence, "script.approval.evidence");
  }
  return {film_id, revision: script.revision, status: script.status, sha256};
}

function checkProduction(plan, breakdownOnly) {
  requireValue(Number.isSafeInteger(plan.duration_ticks) && plan.duration_ticks > 0, "Invalid duration_ticks");
  const steps = new Set();
  requireValue(Array.isArray(plan.progress), "Expected progress array");
  for (const { step, status, note } of plan.progress) {
    requireValue(Number.isInteger(step) && step >= 1 && step <= 23 && !steps.has(step), "Invalid or repeated step " + step);
    steps.add(step);
    requireValue(["pending", "active", "verified", "blocked", "skipped"].includes(status), "Invalid status at step " + step);
    text(note, "note at step " + step);
  }
  requireValue(Array.isArray(plan.assets) && Array.isArray(plan.scenes) && plan.scenes.length, "Expected assets and at least one scene");
  unique(plan.assets.map(asset => asset.id), "asset ID");
  unique(plan.scenes.map(scene => scene.id), "scene ID");
  const library = new Map();
  for (const {id, kind, design} of plan.assets) {
    text(design, id + ".design");
    library.set(id, text(kind, id + ".kind"));
  }

  const shots = new Set();
  let cursor = 0;
  let previous;
  for (const scene of plan.scenes) {
    const {id, set_id, beat} = scene;
    text(beat, id + ".beat");
    requireValue(library.get(set_id) === "environment", id + " needs an environment: " + set_id);
    const required = unique(scene.requires, id + ".requires");
    for (const asset of required) requireValue(library.has(asset), id + " missing asset " + asset);
    if (breakdownOnly) continue;
    requireValue(Array.isArray(scene.shots) && scene.shots.length, id + " has no shots");
    const unused = new Set(required);
    for (const shot of scene.shots) {
      const label = id + "/" + text(shot.id, id + ".shot.id");
      requireValue(!shots.has(shot.id), "Duplicate shot " + label);
      shots.add(shot.id);
      text(shot.action, label + ".action");
      requireValue(shot.start_tick === cursor && Number.isSafeInteger(shot.end_tick) && shot.end_tick > cursor,
        label + " expected a positive interval starting at tick " + cursor);
      const active = unique(shot.assets, label + ".assets");
      for (const asset of active) {
        requireValue(required.has(asset), label + " undeclared asset " + asset);
        unused.delete(asset);
      }
      checkBoundary(shot.entry, active, label + ".entry");
      checkBoundary(shot.exit, active, label + ".exit");
      if (Object.hasOwn(shot, "cut_reason")) text(shot.cut_reason, label + ".cut_reason");
      if (previous && !shot.cut_reason) {
        for (const [asset, state] of Object.entries(previous.exit)) {
          if (active.has(asset)) requireValue(shot.entry[asset] === state, label + " continuity mismatch for " + asset);
        }
      }
      cursor = shot.end_tick;
      previous = shot;
    }
    requireValue(!unused.size, id + " missing from shots: " + [...unused].join(", "));
  }
  if (!breakdownOnly) requireValue(cursor === plan.duration_ticks, "Shots end at tick " + cursor + ", expected " + plan.duration_ticks);
  return {film_id: plan.film_id, assets: library.size, scenes: plan.scenes.length, shots_checked: shots.size};
}

function measureTiming(plan) {
  const { delivery, target_duration_ticks, duration_mode } = plan;
  requireValue(Number.isSafeInteger(target_duration_ticks) && target_duration_ticks > 0, "Invalid target_duration_ticks");
  requireValue(["estimate", "exact", "maximum"].includes(duration_mode), "Invalid duration_mode");
  requireValue(delivery?.revision === plan.script.revision, "Missing or stale delivery revision");
  const expected = unique(delivery.expected_cue_ids, "approved cue IDs");
  const { cues, pauses } = delivery;
  requireValue(Array.isArray(cues) && Array.isArray(pauses), "Missing cues or pauses");
  unique(cues.map(cue => cue.cue_id), "cue ID");
  const voices = new Map();
  const intervals = [];
  for (const cue of cues) {
    const id = cue.cue_id;
    requireValue(expected.delete(id), "Unexpected cue " + id);
    const speaker = text(cue.speaker_id, id + ".speaker_id");
    const voice = text(cue.voice_profile_id, id + ".voice_profile_id");
    requireValue(!voices.has(speaker) || voices.get(speaker) === voice, "Voice changed at " + id);
    voices.set(speaker, voice);
    text(cue.source, id + ".source");
    requireValue(["generated", "placed", "reviewed"].includes(cue.status), "Unmeasured cue " + id);
    requireValue(Number.isSafeInteger(cue.actual_duration_ticks) && cue.actual_duration_ticks > 0,
      "Invalid measured duration " + id);
    intervals.push({ id, start: cue.start_ticks, end: cue.start_ticks + cue.actual_duration_ticks,
      overlaps: unique(cue.overlap_with, id + ".overlap_with") });
  }
  requireValue(!expected.size, "Missing cues: " + [...expected].join(", "));
  for (const pause of pauses) {
    intervals.push({ start: pause.start_ticks, end: pause.end_ticks, reason: text(pause.reason, "pause.reason") });
  }
  intervals.sort((a, b) => a.start - b.start);
  let cursor = 0;
  let active = [];
  for (const { id, start, end, overlaps } of intervals) {
    requireValue(Number.isSafeInteger(start) && start >= 0 && Number.isSafeInteger(end)
      && end > start, "Invalid audio interval at " + start);
    requireValue(start <= cursor, "Unexplained speech gap " + cursor + ".." + start);
    active = active.filter(item => item.end > start);
    if (id) {
      requireValue(active.length === overlaps.size && active.every(item => overlaps.has(item.id)),
        "Unmatched overlap at " + id);
    } else {
      requireValue(!active.length, "Pause overlaps audio plan at " + start);
    }
    active.push({ id, end });
    cursor = Math.max(cursor, end);
  }
  requireValue(cursor > 0, "Empty performance");
  const delta_ticks = cursor - target_duration_ticks;
  const fits_target = duration_mode === "estimate" || delta_ticks === 0 || (duration_mode === "maximum" && delta_ticks < 0);
  return { target_duration_ticks, duration_mode, measured_end_ticks: cursor, delta_ticks, fits_target };
}

function packageSpans(packages, ranges, duration) {
  if (ranges === undefined && packages.size <= 1) {
    return new Map([...packages].map(source => [source, duration]));
  }
  requireValue(Array.isArray(ranges) && ranges.length === packages.size,
    "Provide one comp_ranges entry per Film package");
  const spans = new Map();
  for (const { source, start_ticks, end_ticks } of ranges) {
    requireValue(packages.has(source) && !spans.has(source), "Unexpected or repeated Comp range " + source);
    requireValue(Number.isSafeInteger(start_ticks) && Number.isSafeInteger(end_ticks)
      && start_ticks >= 0 && start_ticks < end_ticks && end_ticks <= duration,
      "Invalid Comp range " + source);
    spans.set(source, end_ticks - start_ticks);
  }
  return spans;
}

function checkCompDuration(directory, source, span) {
  const cli = process.env.SFRAME_CLI ?? "sframe";
  const output = execFileSync(cli, ["validate-comp", directory, "--json"], { encoding: "utf8" });
  const { ok, result } = JSON.parse(output);
  requireValue(ok && Number.isSafeInteger(result?.duration_ticks), "Invalid Comp duration for " + source);
  const ticksPerMs = 120;
  const expected = Math.ceil(span / ticksPerMs) * ticksPerMs;
  requireValue(result.duration_ticks === expected,
    source + " duration is " + result.duration_ticks + " ticks, expected " + expected + " from the measured cut");
}

function checkDelivery(plan, directory) {
  const timing = measureTiming(plan);
  const { delivery, duration_ticks } = plan;
  const { cues, pauses } = delivery;
  requireValue(timing.fits_target, "Performance violates " + timing.duration_mode + " duration");
  requireValue(timing.measured_end_ticks === duration_ticks,
    "Performance ends at " + timing.measured_end_ticks + ", retime shots and Comp or account for the ending");
  for (const cue of cues) requireValue(cue.status === "reviewed", "Unreviewed cue " + cue.cue_id);
  for (const scene of plan.scenes) {
    for (const shot of scene.shots) {
      requireValue(shot.status === "verified", "Unfinished shot " + shot.id);
      text(shot.review, shot.id + ".review");
    }
  }
  for (const step of [19, 20, 21, 22]) {
    requireValue(plan.progress.some(row => row.step === step && row.status === "verified"),
      "Unverified production step " + step);
  }
  const packages = unique(delivery.film_packages, "Film packages");
  if (!packages.size) text(delivery.non_film_reason, "non_film_reason");
  const spans = packageSpans(packages, delivery.comp_ranges, duration_ticks);
  const checker = fileURLToPath(new URL("../../sframe-film/scripts/check-film.mjs", import.meta.url));
  for (const source of packages) {
    requireValue(/^clips\/comp\/[^/\\]+$/.test(source) && ![".", ".."].includes(source.split("/")[2]),
      "Invalid Film package " + source);
    const packageDirectory = join(directory, "../..", source);
    execFileSync("bun", [checker, packageDirectory], { stdio: ["ignore", "ignore", "inherit"] });
    checkCompDuration(packageDirectory, source, spans.get(source));
  }
  return { ...timing, film_packages_checked: packages.size, cues_checked: cues.length, pauses_checked: pauses.length, duration_ticks };
}

try {
  const [file, mode, ...extra] = process.argv.slice(2);
  requireValue(file && !extra.length && [undefined, "--review", "--approved", "--breakdown", "--timing", "--delivery"].includes(mode),
    "Usage: node check-production.mjs production.json [--review|--approved|--breakdown|--timing|--delivery]");
  const plan = JSON.parse(readFileSync(file, "utf8"));
  const script = checkScript(plan, dirname(file), mode === "--review");
  let result = script;
  if (mode === "--timing") result = measureTiming(plan);
  else if (mode !== "--review" && mode !== "--approved") result = checkProduction(plan, mode === "--breakdown");
  if (mode === "--delivery") Object.assign(result, checkDelivery(plan, dirname(file)));
  console.log(JSON.stringify(result));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
