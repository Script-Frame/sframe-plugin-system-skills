# Shot planning

Build an initial beat order from the script. Lock durations after measuring speech. Use Comp-local integer ticks at 120000 per second. Treat intervals as [start, end). Derive boundaries from the project frame rate and absolute frame indices to avoid cumulative rounding. Keep placement offsets separate. For a cut at frame N inspect frames N−1 and N. A transition has one explicit overlap window and two participating shots.

## Worked example

At 24 fps a frame spans 5000 ticks. In a five-second scene a child hears a bell and passes a key. These illustrative timings assume a measured one-second line.

| Shot | Frames inclusive | Ticks exclusive at end | Staging |
| --- | --- | --- | --- |
| S1-A | 0–35 | 0–180000 | Wide. Bell at frame 12. Child looks right and raises the key. End with the key in the child's right hand. |
| S1-B | 36–83 | 180000–420000 | Match the gaze and wrist. Line L1 runs from 210000 to 330000. Listener opens a palm during the line. Both hands touch at frame 78. |
| S1-C | 84–119 | 420000–600000 | Close on the same grip. Transfer ownership at frame 88. Child releases, listener closes fingers and the key settles. |

Use measured cue offsets for speech. A cue may span a cut. Keep a single audio instance across that cut. On direct seek, derive ownership, pose and expression from absolute time. Never rely on a previous frame having executed.

## Review

- Confirm coverage from zero through the measured and reconciled duration. Explain holds, gaps and overlaps. Check each cue against its actual media length.
- Run the [Comp acceptance checks](../../sframe-comp/references/comp-clips.md#acceptance-checks). Capture the start, last visible frame, both sides of cuts, contact poses and dialogue peaks. Inspect images, including face and limb alignment, occlusion and screen direction.
- Compare playback with a direct seek and backward seek to the same pose. Test the final Timeline context after placement. Listen across cuts for duplicate voices, drift, clipping and missing ambience.
- Record observed results separately for validation, visual inspection and listening. Mark unavailable checks pending and state the blocker.

## Cinematography

For 2D Film SDK staging use the [Film camera](../../sframe-film/references/camera.md). For a Three.js and GSAP production the [shot schema](shot-list.schema.json) and [camera example](camera-director.js) provide optional framing and light presets. Validate the list before use. Match set_id to the production plan, keep positive intervals and derive seconds from the same absolute frame boundaries.

| Intent | Framing and movement |
| --- | --- |
| Geography | Wide establishes distance, entrances and the action axis. |
| Conversation | OTS keeps a listener in the foreground. Cut on a look or a change of intention. |
| Revelation | CU or ECU isolates a face, detail or prop. Leave space for the reaction. |
| Power or imbalance | LowAngle emphasizes height. Reserve a brief DutchTilt for a motivated disruption. |

For rapid comedy try 1.5–3 second beats. Let a longer performance breathe when the action holds attention. Match subject screen position for a match cut. Allow at least 0.18 seconds for the example whip pan. Begin with a hard cut so the starting camera is defined.

In mount build one paused buildDirectorTimeline per placement with a dedicated camera state and an explicit gsapLib. On each render seek to absolute Comp seconds, apply position, look target and roll in that order, then applyMoodLighting for the current shot. Re-evaluate mood after backward seeks. Dispose the timeline with the placement.

## Quality control

Use the [review checklist](qa-checklist.json) for repeatable tests. Its Shorts layout, audio thresholds and Library margins are example targets for those formats. Check the actual delivery frame and avoid covering faces, hands and hero props. Compare A → B → A captures on the same backend. Investigate differences in pose, particles or camera.

For local WAV packages, run `node "<skill-directory>/references/qa-audio-check.mjs" "<comp-directory>" --json` with the directory containing this skill's SKILL.md. The [WAV checker](qa-audio-check.mjs) uses filename conventions to classify tracks. Check the file count and classifications against the cue sheet. Verify speech overlaps and listen to the assembled mix separately. Silent projects can skip this check.

Record severity, file or frame, expected and observed behavior, targeted fix and retest outcome. Repeat the package checks after edits. Export only when requested.
