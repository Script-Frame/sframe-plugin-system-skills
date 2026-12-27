---
name: sframe-cli
description: Create and edit SFrame projects from the CLI, inspect and import Library clips, capture exact frames, and export video through the headless worker.
---

# SFrame CLI

Use the project-compatible `sframe` and `sframe-engine-worker` binaries. Keep them in the same directory or set `SFRAME_CAPTURE_WORKER` to the worker path. The executables use `.exe` on Windows. Render a saved project with `sframe render`. For a project open in Desktop, choose its scene and use **Export** in the app. Follow the [clip authoring contract](../sframe-comp/SKILL.md) when validating a clip.

Download **SFrame System Skills** once in **Settings → Plugins**. Projects without a pin use the selected official pack. Use `--skills` only after download to take a local snapshot.

For a Live Comp URL run `sframe comp live <id> --json` from the project root.
Read the first line and return the complete result.url including its private
fragment to the requester. Keep the process running while viewing. It serves
one saved Comp locally for 1 hour without Desktop or MCP.
Use the folder name under clips/comp as the ID. Add `--at 2.5` for a source time in seconds. Run as a long-lived process, read one JSON line without waiting for exit, and stop it on request. The local port is assigned at startup. Never guess a token or send it to a public service. The player checks saved changes every two seconds. For an attached Desktop session see [MCP links](../sframe-edit/references/editor-mcp.md#playable-comp-links).

| Operation | Invocation |
| --- | --- |
| Initialize the current directory | `sframe init --json` or `sframe init --skills --json` to install the pinned pack under the project's `.sframe/skills/` |
| Open an existing project in Desktop | `sframe .`, `sframe ./path/to/project`, or `sframe ./project.json`. With `--json`, `open_requested` confirms dispatch to Desktop. |
| Locate or install the pinned skill pack | `sframe skills path comp --json` and `sframe skills install --json` |
| Create a project | `sframe project create <existing-parent> --name <name> --json` |
| Create an editable Comp package in the current project | `sframe comp init <id> --name <name> --duration-ms <ms> --json` |
| Find or copy a [reusable actor](../sframe-character/SKILL.md) | `sframe characters list --project --json` then `sframe characters add <item-id> --project --comp <comp-id> --json`. Use the three-digit id returned by the list. Read the returned guide and bind the actor to the scene. |
| List Comp templates or find a guide by its exact catalog ID | `sframe comp templates --json` and `sframe comp templates <template-id> --json` |
| List caption templates or find an installed guide by ID | `sframe captions templates --json` and `sframe captions templates <template-id> --json`. Pass `--pack <plugin-id>` if the ID is ambiguous. Read the file at `result.guide`. |
| Copy a sample or initialize a non-film template Comp | `sframe comp init --template <template-id> --json`. For animated films follow [Film integration](../sframe-film/references/architecture.md#adapt-a-template-for-film) and create a blank Comp without --template. |
| Read scene IDs, tracks and clip IDs | `sframe scene list <project> --json` and `sframe scene show <project> <scene-id> --json` |
| Set scene duration without trimming clips | `sframe scene set-duration <project> <scene-id> --ticks <ticks> --json` |
| Import media or a Comp and resolve its source | `sframe library import <project> <path> --json` |
| List sources and available presets | `sframe library list <project> --json` |
| List profiles and voice groups (join `groups[].members[].profile_id` to `profiles[].id`) or create a profile | `sframe audio profiles list --json` or `sframe audio profiles create <reference-audio> --provider <provider> --name <name> --json` |
| Synthesize speech into a local WAV | `sframe audio synthesize --profile-id <id> --text <text> --output <new.wav> --json` |
| Find and import a recording | Start with `sframe sound providers --json`. Follow [recorded effects](../sframe-sound/references/recorded-effects.md) for search, preview, download and Library import. |
| Render code-generated music or effects | Follow [sframe-sound](../sframe-sound/SKILL.md), then run `sframe sound validate <recipe.json> --json` and `sframe sound render <recipe.json> --output <new.wav> --json`. |
| Start a Vibe video from a local JPEG/PNG or Vibes media ID | In Settings → Image to Video, install `session.json`, then run `sframe image-to-video start --image <source.png> --prompt <motion> --json` or use `--media-id <vibes-image-id>`. Vibes does not expose output size selection in this mutation. |
| Find, check, wait for, or import a Vibe video | `sframe image-to-video list --json` reads saved jobs. Use `status <job-id>` or `wait <job-id> --timeout-seconds 60` to update one. `import <project> <job-id>` downloads on first import, caches the MP4, and adds a Video Clip to that project Library. Repeat `import` with another project to reuse it. |
| Get a transcript and timed caption cues | `sframe audio transcribe <local-media-or-project> --language <code> --json`. For a project, add `--scene <id>` and repeat `--clip-id` for selected placements |
| Plan placement before applying it | `sframe timeline plan-insert <project> --scene <id> --file <path> --json` |
| Apply a Core Timeline edit or ordered JSON array | `sframe timeline apply <project> --scene <id> --file <path> --json`. Use `--file -` for stdin |
| Check the three-file API 1 package structure for any clip kind without executing JavaScript or fetching CDN resources | `sframe validate-clip <package-directory> --json` |
| Validate a Comp directory and its fingerprint before placing it | `sframe validate-comp <package-directory> --json` |
| Validate the input and timed media | `sframe lint <project> --json` |
| Inspect resolved timing at the output rate | `sframe timeline <project> --fps 30 --json` |
| Load in the worker and seek back after the last frame | `sframe check <project> --determinism --json` |
| List Preview requests | `sframe annotations list . --json` |
| Read the brief | `sframe annotations get . <batch-id> --summary --json` |
| Get saved PNG | `sframe annotations image . <batch-id> --region 1 --output crop.png --json` or replace `--region 1` with `--tick 0` |
| Check candidates against the PNG | `sframe annotations inspect . <batch-id> --region 1 --json` |
| Read a saved batch | `sframe annotations get . <batch-id> --json` |
| Inspect exact scene ticks | `sframe snapshot <project> --scene <id> --ticks 0,60000,120000 --output <dir> --json` |
| Inspect, plan or edit videos inside one Comp | `sframe comp video <id> --json` and [footage editing](../sframe-comp/references/footage-editing.md) |
| Capture a Library source | `sframe snapshot <project> --source <id> --ticks 0,60000 --output <dir> --json` |
| Export all frames as PNG | `sframe render <project> --format png-sequence --output <new-dir> --fps 30 --json` |
| Export MP4 or WebM | `sframe render <project> --format <mp4\|webm> --output <video> --fps 30 --json` |
| Export a seekable project with four workers | `sframe render <project> --workers 4 --output <video.mp4> --fps 30 --json` |

Choose snapshot times inside the actual duration. Timeline uses 120,000 ticks per second. Use `snapshot --at` with `--fps` to select frame indices from seconds. Use `--backend webview` for a specific Wry comparison. A render output needs an existing parent directory. Set `--overwrite` when replacing that file is intended. Use `--variables '{"title":"New title"}'` for root values.

For voiced films use [measured voice timing](../sframe-filmmaking/references/long-form.md#measure-before-locking-the-cut) before choosing --duration-ms. Verify result.duration_ticks from validate-comp against the selected performance after each retake.

Placement uses the package duration when declared. For imported video or audio without a declared duration, omit `duration_ticks` to let the CLI measure it from the media stream.

With matching Desktop and CLI versions, `scene show`, `timeline plan-insert` and `timeline apply` automatically target the open editor by project path. A changed batch creates one Undo step there. Closed projects save directly to `project.json`. Other commands do not share this routing. Close older Desktop versions before editing. If the connection fails, inspect the scene before retrying. For a granted [Editor MCP](../sframe-edit/SKILL.md) session, respect its permissions. Save verification snapshots outside the clip package, for example in `out/snapshots`. SFrame derives the Library preview from the clip source.

When checking a track or clip edit, inspect `result.composition.clips` in `timeline --json`. Compare the intended clip's `id`, time fields, and optional `track_index`. Project clips report exact timings in `timeline_timing`; standalone compositions use `start_ms` and `duration_ms`. Verify the clip boundaries in preview or snapshots. See the [authoring standard](../sframe-edit/references/timeline-tracks-clips.md) for track assignments and clip boundaries.

For a PNG sequence, use a new output directory. To review audio, listen to a video export with audio enabled.

Verify saved video exports with SFrame CLI. Read `result.frame_count`, `result.fps`, and `result.workers` from `sframe render --json`. To check the saved file, import it into a verification project with `sframe library import`. Use `timeline plan-insert` with the returned source and omit `duration_ticks` so SFrame measures the video. Read `result.placements[0].duration_ticks`. Use `sframe snapshot --source` on the imported video to verify its decoded dimensions and inspect frames at the start, middle, and near the end.

Read the versioned JSON result, its error code on failure, and the process exit status. A passing determinism check covers the first-frame round trip. For a parallel-sensitive scene, render with one worker and the proposed worker count using identical settings. Use the [frame comparison guide](references/frame-comparison.md) to compare PNG outputs and verify the final frame count.

For a top-level HTML entry without `project.json`, use the [standalone HTML reference](references/standalone-html.md) for timed elements, animation, and reusable scenes.

For timing work, distinguish end-to-end `total_ms` from stage totals. In parallel mode, `seek_and_capture_ms` is coordinator time receiving pixels, while `capture_breakdown` sums work across workers.

## Verify WebGL frames

For an active editor project with authorized MCP access, use `sframe_preview_capture_frames` to verify the requested source or scene. For CLI work, use `sframe snapshot`. If WebGL context creation fails, report the exact error, capture route and unverified frames. Do not infer a permissions issue from a graphics error alone, change permissions, or rewrite the Comp to hide the failure.

Use `annotations list . --offset 0 --limit 50 --json` to page through saved batches. Confirm the selected project and batch before use. Snapshot runs without --output get separate directories. Use --overwrite only for intentional replacement. For render, choose --auto-workers or a fixed --workers count (default 1, maximum 4, subject to available resources).
