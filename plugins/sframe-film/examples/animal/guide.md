# Cat hears a bell

```sh
bun "$FILM_SDK/examples/init-film.ts" bell-cat "Bell cat" --rig cat
```

In characters/cat/actions.js, inspect the supplied schedule and replace overlapping cues for the same joints. In this rig hear is a character capability and blink belongs to the eye. Return the following cues from schedule(actor, hz) for an isolated reaction study.

```js
return [
  { id: "earsUp", capabilityId: "hear", startTicks: hz, durationTicks: hz },
  actor.object(actor.instance.id + ".leftEye").play("blink", {
    id: "leftBlink", startTicks: Math.round(1.3 * hz), durationTicks: Math.round(0.24 * hz)
  })
]
```

Inspect the ears, paws, tail and eye independently. At closure, verify the covered pupil disappears and the other eye stays open. Preserve the gait phase across a cut. A separate bell prop keeps its own ID when detached.
