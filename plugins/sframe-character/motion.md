# Directing an articulated actor

Plan intentions before naming actions. A character noticing a clue may freeze, turn the eyes, draw back, lean closer and reach. A skeptical character may hold still, narrow one eye and lower the prop instead. Vary the acting, including moments of stillness. Avoid playing a default greeting or idle on every cut.

## Cue sheet

Write one row per action. Keep the time unit explicit. Use measured word and contact times when available. The following is an authoring example, not a required SDK method.

| Seconds | Intent | Channels and timing | Check |
|---|---|---|---|
| 0–0.65 | Hear a sound | Halt the current gesture, lead with gaze, delay head by 3 frames at 30 fps, then chest | Keep the last planted foot or supporting elbow fixed |
| 0.65–1.55 | Find its source | Angle shoulders, compress the near cheek, shift the far eye with the face | Face landmarks stay on the skull. Change view artwork before the silhouette breaks |
| 1.55–2.7 | Reach for a prop | Counterbalance, lead from upper arm, extend forearm, open fingers, close on contact | Solve the hand to the handle before parenting the prop to the grip |
| 2.7–4.1 | Examine it | Lift in an arc, lead focus to the target, arrest the wrist, let cloth settle | The handle stays in the palm at full speed and during a scrub |
| 4.1–5.2 | React | Hold, release tension with an exhale, change expression, hand off to next cue | Match outgoing pose and velocity, or cut intentionally to a different camera |

## Compose the performance

- Give each actor stable traits such as effort, preferred hand and reaction time. Author at least two readings of a repeated important gesture. Change the target, arc, timing, pause or posture according to intent. Never mirror asymmetric costumes, lettering or handedness blindly.
- Separate support and locomotion, acting gestures, face and secondary movement. Give each joint one owner per layer. Blend normalized base poses, add local offsets with masks, then solve limits, contact and attachment. Rotate across the short arc unless a spin is explicitly authored. Preserve a shared clock for breathing, blinking and hair.
- Follow speech emphasis without moving every channel on every syllable. Keep listener visemes closed. Let attention move during pauses. Use new view drawings for profile turns. A front photo alone is insufficient for an accurate turnaround.
- For quadrupeds coordinate weight and paw contacts, carry the spine through the step and delay the tail from its base. For wings or fins propagate phase from the root to the tip. Match species and available anatomy. A bust only needs actions inside its visible range.

## Verify

1. Sample neutral, anticipation, contact, hold and release. Check the same scale against the reference. Each named action must have a readable silhouette or facial change.
2. For every supported adjacent action pair, compare the final pose just before the seam with the incoming pose and inspect velocity on either side. A shared neutral pose is appropriate for a rest, but avoid returning to neutral during a continuous reach.
3. Sample every local frame for finite transforms and picking bounds, stable bone lengths, grip alignment and planted contacts. Check eyes, hands, prop edges and overlapping limbs at actual output size.
4. Capture real frames with SFrame. Seek forward, backward and back to the same tick. Compare the images and object IDs. Report limits such as bounds-only picking, single-view parts and unverified poses.
