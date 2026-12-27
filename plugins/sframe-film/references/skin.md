# Skin library and wardrobe

For a supplied Film runtime with skinFromTemplate, prefer new HumanRig() for front-facing humans, new QuadrupedRig() for side-view animals and new FishRig() for side-view fish when their proportions fit. Extend the closest prefab or CharacterRig for new anatomy. Read rig.requiredAssets. Supply a single template with data-film-kind="group", a flat untransformed named SVG group per asset and local CSS fills. Default shapes omit data-variant. Alternate artwork uses the part ID as its group and data-variant on its shapes. Use rig.bindSkin(skinFromTemplate(await load(path))), instantiate with unique actor IDs, compilePerformance for each actor and sampleCharacter at source ticks. Keep selection hierarchy separate from joint.parentId. Verify independent part actions and repeatability on reverse seek.

For 2D wardrobes use sframe-character-sdk/wardrobe and examples/characters/muop/wardrobe.js from the local package. Define semantic anchors, bind local pieces to them with dressCharacter, then select independent slots per instance. Use a scheduled change for a temporary outfit, bare_SLOT to remove an item from a generated slot and compileAttachment for props that leave the body. For shared prefabs, camera cuts, glow lights, 2D collisions and landmark morphs use sframe-film-sdk/entities and sframe-film-sdk/world as in examples/characters/studio.js. Recompile after structural component edits. Check silhouettes, garment layering, exposed body parts, picking and reverse seeks around each change.

Use model.listSkins() to discover registered IDs and their slots. To dress an actor before playback, pass model.replaceSkin(spawn, skinId, selection) to model.instantiate. Compose replacements by passing the returned spawn to the next call. Select a complete part hierarchy with {subtree:"leftEye"} and refine it with include or exclude. Use the base skin ID to restore individual slots. For live edits, use inspectCharacter at the selected tick. Only target chains listed in availableChains. Pass contacts and wear changes together to history.apply for a single undo step.

For SDKs exposing model.createSkinControls, call rig.bindSkins(base, skins, patches) before mounting. Include named data-variant alternatives on base artwork. Create one controls object per actor with model.createSkinControls(actor.instance.id). Merge their catalog objects into Object.create(null) and assign the JSON string to root.dataset.filmSkins once. In samplePose(tick, shot, nodes, params), pass controls.resolve(params.filmSkins) as the third argument to sampleCharacter before bindCharacterPose. The `set_film_skin` action stores placement choices in filmSkins and shot choices in filmShotSkins[shotId]. For each key the shot wins, then children override parents. Set `skin_id` to null to remove one override. Test the same tick with and without overrides and confirm joint matrices match. For wrist direction use leftHandAim or rightHandAim alongside leftReach or rightReach. Aim rotates one joint toward a scene point, so omit bend and avoid targeting the joint pivot.

Pass the same array of complete SkinInput objects to each compatible character via `appearance: { morphology, skin: { base, library } }`. Keep actor IDs independent of skin IDs. A library member needs a unique stable ID, the exact artwork keys required by the rig and matching local pivots. The binder excludes the base ID and mismatched key sets. Use patches for partial artwork. Test both facing directions, reverse seek and part selection.

In the duel example each skin lives in `skins/<id>/index.html` and `style.css`. Declare both as hidden data-film-resource elements with data-clip-asset paths in the Comp main element. The example catalog reads these declarations through createTemplateLoader and skinFromTemplate. New skins require no changes to actions. Refresh the fingerprint and validate the Comp after editing. Use the controls bridge above to resolve skin overrides stored on each placement.

## Add a full look without changing the rig

Inspect a working full set for the same modules. Record every required key, joint origin, side convention and optional view. Place the new files under a unique ID. This snippet shows only the body group. Complete all other keys before binding as a full skin.

```html
<template data-film-api="1" data-film-object="jade" data-film-kind="group"
          data-film-label="Jade" data-film-style="./style.css">
  <svg xmlns="http://www.w3.org/2000/svg">
    <g data-film-object="body" data-film-label="Tunic">
      <ellipse id="silk" class="cloth" cx="0" cy="-24" rx="25" ry="40"/>
    </g>
  </svg>
</template>
```

Set `.cloth { fill: #15766c; }` in that skin's style.css. Register resources in the Comp main element.

```html
<span hidden data-film-resource data-clip-asset="./skins/jade/index.html"></span>
<span hidden data-film-resource data-clip-asset="./skins/jade/style.css"></span>
```

For the packaged film-duel pattern, use the catalog loader and create the controls after building each character. Use the rig, appearance and behavior layers from the actor definition.

```js
const character = new LayeredCharacter({ id: actorId, x, y }, layers)
const controls = character.model.createSkinControls(actorId)
const show = character.compile(clock)
cast.push({ controls, show })
// After all actors have joined the cast, once at mount
root.dataset.filmSkins = JSON.stringify(Object.assign(Object.create(null),
  ...cast.map(item => item.controls.catalog)))
// Inside samplePose(tick, shotId, frame, params)
for (const item of cast) {
  const slots = item.controls.resolve(params.filmSkins)
  bindCharacterPose(sampleCharacter(item.show, tick, slots), frame)
}
```

For an Editor-only change, select an ID from the current catalog. Preserve all other placements unless requested. Example Timeline edit for a compatible character in the duel demo.

```json
{"action":"set_film_skin","clip_id":"film-duel-shot","object_id":"lam","skin_id":"moon","scope":{"shot":"bridge"}}
```

Use actual placement and shot IDs. Default scope is "clip". "scene" and "project" match placements of the same Comp source only. With skin_id null, reset one target. With reset_all true and skin_id null, clear an actor and its child choices at that scope. A shot override survives a clip reset. Never manufacture catalog entries for missing artwork. Reuse between Comps requires packaging the resources with each destination.
