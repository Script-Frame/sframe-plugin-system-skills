# A creature with a swiveling eye

For a new anatomy, use CustomRig from the supplied SDK's sframe-character-sdk/custom-rig export. This is the rig layer of a character, to be bound to a Skin and behavior before mounting.

```js
const rig = new CustomRig([
  { id: "shell", name: "Shell", asset: "shell", children: [
    { id: "eye", name: "Eye", asset: "iris", joint: { x: 12 } }
  ] }
])
const guide = rig.createSkeleton({ id: "scout", name: "Scout", revision: 1 })
const actor = guide.instantiate({ id: "scoutA", x: 180, y: 120 })
```

Inspect rig.requiredAssets. Author shell and iris groups in local coordinates. The object ID scoutA.eye stays stable when the iris artwork changes. For independent rotation, add a gesture to rig.getPart("eye") before compilation and schedule the declared action using [behavior](../../references/behavior.md). Rebuild with the bound artwork. Check the local pivot while the shell tilts. Dispose the diagnostic actor before mounting the production instance.
