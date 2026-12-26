# Finish a continuous film

## Before production

Plan the [dedicated introduction](opening-hook.md#long-videos) before any chapter. At delivery replay the first 30 seconds and the complete introduction without the title or description. Record the result separately from technical validation.

Confirm whether the requested result is a script, animatic, finished editable film or export. Preserve the [screenplay approval](script-review.md) gate. For a finished work include a complete spoken script in review. Give every approved line a stable cue ID. Read the whole script aloud for flow. Each sequence must carry a question, action or consequence into the next. Remove chapter recaps and repeated greetings unless the format needs them.

## Measure before locking the cut

A request for a 12-minute film means a finished film with a provisional budget of 720 seconds (86,400,000 ticks). Only the duration is provisional. Preserve target_duration_ticks in production.json. Choose duration_mode from the brief.

| Brief | Mode | After measuring |
| --- | --- | --- |
| 12 minutes, roughly 12 minutes, natural reading | estimate | Accept a shorter or longer cut dictated by the performance. Report the difference. Investigate large differences for missing or repeated content before accepting. |
| Exactly 12 minutes or a locked slot | exact | Match the specified length. |
| At most 12 minutes | maximum | Shorter is acceptable. |

Measure selected TTS takes or the user's actual recording. Preserve original timestamps and pauses for continuous recordings. For separate takes place each from the preceding measured end plus a motivated pause or minus an intentional overlap. Recalculate starts after a retake. Keep background music and ambience out of the speech clock. Include intended wordless beats, reaction time and final decay as pauses. Avoid counting silence twice. Do not pad with loops, truncate lines or force a voice speed. For a hard timing conflict revise staging first, then seek approval for changed words or a changed limit.

Before final staging populate delivery as below with generated, placed or reviewed cues and run:

```sh
node "$SKILL_DIR/scripts/check-production.mjs" "$PLAN" --timing
```

This reads declared measured intervals without editing files. Check fits_target. For example, an 11:42 performance with a three-second closing reaction ends at 11:45. Use 11:45 for an estimated 12-minute brief. Record measured_end_ticks as duration_ticks, adjust shot boundaries, root duration, lip sync, captions, camera, sound beds and any authorized placements together. Account for frame rounding in the final hold. Recheck the actual package duration with validate-comp and compare the final Timeline range. Preserve the approved screenplay hash during timing-only changes. Recheck after every changed take.

Keep the performance in ticks (120,000 per second). For a full-length Comp use the measured end. For a segment use its measured end minus start. Convert only the resulting span to integer milliseconds with `Math.ceil(span_ticks / 120)` so the last syllable fits. Use that value for both `--duration-ms` and `data-clip-duration-ms`. Leave any sub-millisecond remainder in the final hold. Never round each cue. Regenerate the package fingerprint after edits. Verify the last audible word, the closing reaction and the end of each placement. Report the draft, measured cut and difference.

## Build one performance

1. Copy the complete approved cue ID list into the [production record](production-state.md) before synthesis. Keep it independent of successful outputs. Anchor each sequence to a film-wide time range. Use one casting and pronunciation sheet for the film.
2. After approval, test a representative passage with a speaker change and a cut. Match pace, energy, mic perspective and perceived level. Keep one continuous take through visual cuts when the thought continues. Split at natural breaths or speaker turns within provider limits. Keep neighboring lines as performance context outside the spoken text.
3. Lock the selected takes before detailed animation. Listen to the end of the preceding take and the start of the next together. Check breaths, leading and trailing silence, sudden changes in delivery and missing consonants. Regenerate the affected phrase with context when needed. Avoid a fixed gap after every sentence. Recompute dependent timing, mouth cues, captions and cuts after any change.
4. For recorded ambience and effects follow [catalog selection and timing](../../sframe-sound/references/recorded-effects.md). Keep a continuous ambience bed per location. Carry the outgoing voice over the next image or introduce the next sound before the cut when motivated. Crossfade compatible ambience tails, duck music under speech and restore it between phrases. Avoid restarting a track at every shot or fading through syllables. Check for duplicate Comp and Timeline playback.
5. Work in manageable sequences on one master clock. Save each sequence's incoming and outgoing pose, cue, room tone, music position and unresolved action. Resume from that record and replay across the join. For example if a sentence spans 119.4–121.2 seconds across a cut at 120, bind it once and review both shots together.
6. Replace rough poses, proxy assets and static timing cards in every shot. Check deliberate staging, action, reactions, expressions, camera and effects against the approved style. A held shot needs a storytelling purpose. Preserve finished work while completing remaining shots.

## Delivery check

Use the [cue sheet](../../sframe-dubbing/references/cue-sheet.md). In production.json add shot.status set to verified only after inspecting the finished shot, and shot.review with observed evidence. Record verified progress notes for steps 19–22 including the actual mix listened to, joins checked, placement reconciliation and remaining defects. For a silent film verify intended silence.

Add this delivery object to the plan. Example for a six-second film with a two-second line and a reaction.

```json
{
  "delivery": {
    "revision": 1,
    "film_packages": ["clips/comp/morning"],
    "expected_cue_ids": ["line-01"],
    "cues": [
      {
        "cue_id": "line-01", "speaker_id": "narrator", "voice_profile_id": "profile-id",
        "source": "audio/line-01.wav", "start_ticks": 0, "actual_duration_ticks": 240000,
        "overlap_with": [], "status": "reviewed"
      }
    ],
    "pauses": [
      {"start_ticks": 240000, "end_ticks": 720000, "reason": "She watches the door close. Footsteps recede."}
    ]
  }
}
```

List every final animated Film Comp under film_packages relative to the project root, including template adaptations. The checker invokes [Film validation](../../sframe-film/references/validation.md) with Bun for each listed package. Compare the list to the actual assembly. Only for work outside Film such as a footage-only edit use an empty array and explain non_film_reason. Selecting a template or Three.js never exempts an animated film.

For a single full-length Film package, --delivery compares the actual `sframe validate-comp --json` duration with the measured cut rounded up to milliseconds. For multiple packages or a Film segment within a mixed edit, supply `delivery.comp_ranges` with one entry per listed package. Example for two consecutive packages in a six-second cut.

```json
{
  "film_packages": ["clips/comp/open", "clips/comp/close"],
  "comp_ranges": [
    {"source":"clips/comp/open", "start_ticks":0, "end_ticks":240000},
    {"source":"clips/comp/close", "start_ticks":240000, "end_ticks":720000}
  ]
}
```

Ranges describe full package spans at normal speed on the master clock. They can overlap for layered edits. Verify actual Timeline offsets, trims, repeats, speed and coverage separately.

- Use the approved revision. Compare expected IDs to the screenplay. Reconcile every selected source with actual playback. Convert scene-local starts to film ticks once. For supplied recordings use a stable recording identity in the audit's voice_profile_id field only. Assign a separate speaker version for an approved recast.
- Use measured audible placement durations including any intentional trims or speed changes. List simultaneous lines in start order. Each overlap_with array names exactly the earlier cues still playing at that start, including ties in array order.
- Account for each speech-free interval including opening and ending with a specific purpose. Group continuous nonverbal action where appropriate. Music alone cannot justify a missing line. For wordless films use empty cue arrays and describe the nonverbal sequence.
- Listen end to end in the assembled project at normal speed. Inspect scene joins, seek into the middle and resume playback. Check speech intelligibility, clicks, drift, sudden level changes, clipping and the last tail. Fix failures and repeat affected checks. Export only on request.

```sh
node "$SKILL_DIR/scripts/check-production.mjs" "$PLAN" --delivery
```

This checks declared cue timing, review records and validated Film package durations. It cannot measure WAV files independently, hear a mix, verify actual Timeline placements or prove visual quality. If playback or listening is unavailable, keep the relevant stage unverified and report the exact limitation. Report finished shots versus total, reviewed cues versus expected, measured runtime, checked joins and pending work. Never present a rough pass or an unchecked mix as final.
