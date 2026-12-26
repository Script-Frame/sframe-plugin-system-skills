# Stage shots

For each shot record ID, source start and end ticks, visible actors, intent, action, reaction, camera, sound cue and exit pose. Use a single source clock. Compute integer boundaries from cumulative seconds times ticksPerSecond, then subtract adjacent boundaries for durations.

| Example, seconds | Action | Continuity check |
| --- | --- | --- |
| 0–2 | A cat hears a bell, one ear leads the head | Keep the bell screen right |
| 2–5 | A child follows its gaze and reaches | Hand reaches the bell before the sound |
| 5–8 | Bell rings and cat recoils, then settles | Carry hand position and eye line across the cut |

Each shot has id, startTicks, durationTicks, nodes and tracks. Keep the film object registry stable. Use shot-local ticks for track keys, source ticks for a performance spanning cuts. A new shot inherits no implicit state from previous playback. Recreate the incoming pose explicitly. For a straight cut the next shot starts at the previous exclusive end. Use only supported transitions and test both sides of any overlap.

Keep held objects attached to a single owner at a given tick. On transfer, match world pose before switching attachment. Include foreground occlusion, secondary motion and sound only when motivated by the staging. Check the final frame at durationTicks minus one.
