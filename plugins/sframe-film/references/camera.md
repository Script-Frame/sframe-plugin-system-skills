# Frame the action

Stage the scene in authored pixels. Keep aspect ratio and design coordinates stable when the Editor panel resizes. Choose an establishing view for geography, medium framing for gestures and a close view for expression. Preserve screen direction and leave space ahead of moving actors.

For a two-second push, put the camera node in shot.nodes and the track in shot.tracks. Use the clock of this Comp. Keep keys within the shot.

```js
const camera = { id: "lens", kind: "camera", zoom: 1 }
const push = { target: camera.id, property: "zoom", keys: [
  { tick: 0, value: 1, easing: "easeInOut" },
  { tick: 2 * ticksPerSecond - 1, value: 1.12 }
] }
```

Test both endpoints, the fastest part of the move and the cut. Confirm feet, gaze targets and weapon tips stay in frame when needed. A camera zoom cannot reveal unseen anatomy. For turns use [authored views](animation.md). Validate object picking after camera movement.
