# Eyes and speech

When the installed Film package exports sframe-character-sdk/gestures, use addGestures for custom axes and addGaze for independent horizontal and vertical pupil motion. Inspect availableActions before scheduling. For a custom blink, declare the parent eye joint's aperture (width, height, upperShare, lidId), add the direct lid child above the pupil, then use addBlink from sframe-character-sdk/human-face-rig. Check the middle of closure, full closure and reopening. Expect the covered pupil to disappear from the visible hits returned by `listObjects` at full closure. See the local package's README for the exact rig.

For dialogue, time the recording first. Map actual cue boundaries to source ticks. Use supported mouth slots and visemes when alignment is available. With amplitude alone, describe the result as jaw motion. Restore the resting mouth during silence. Offset gaze, brow and head motion so the listener reacts to the speaker.

In the human study, use the same face module used by the rig. Return the generated actions from behavior. Schedule a short surprised reaction only within the actor's performance span.

```js
const face = actor.object(actor.instance.id + ".face")
const actions = modules.face.play(face, "surprised", {
  id: "heardBell", startTicks: hz, durationTicks: Math.round(0.45 * hz)
})
```
