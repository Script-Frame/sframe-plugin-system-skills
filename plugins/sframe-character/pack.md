# Character pack · character.json schema 1

A project owns editable actors under `characters/<slug>/` beside `clips/`. A project actor follows the same file contract as an individual template. Only the distribution pack needs a plugin manifest and license. A Comp gets a separate snapshot under its own characters directory.

A source pack carries editable files, separate from a Film SDK serialized graph. Keep channel rules in project AGENTS.md. The root contains LICENSE, plugin.json and plugins/. For plugin.json supply real author, repository and license values.

```json
{
  "manifest_version": 2,
  "requires": [],
  "items": [{"id":"301","name":"Guide","kind":"character","entry":"plugins/guide/character.json","preview":{"thumbnail":"thumb.webp"}}],
  "id": "studio.cast",
  "name": "Studio Cast",
  "description": "Original cast",
  "version": "1.0.0",
  "kind": "characters_pack",
  "api_version": 1,
  "repository": "https://github.com/studio/cast",
  "license": "LicenseRef-Studio",
  "author": {"name":"Studio","github":"studio","avatar_url":"https://github.com/studio.png"}
}
```

Use a unique three-digit string in `character.json` for `item_id`. In packs the manifest supplies the number and any declared `item_id` must match. Copies keep the number. The CLI and MCP return this number as `id` and the folder slug as `character_id`. Use the number for add operations. Keep action and skin keys descriptive.

Each distributed plugins/<slug>/ has a required character.json, skin/index.json, character.js, README.md and a 640 × 360 thumb.webp captured from the actual isolated actor with alpha and no baked background or labels. Use lowercase ASCII letters and digits separated by hyphens. Include all local dependencies, rig/, appearance/ and behavior/ as needed. Avoid hidden files, symlinks, arbitrary setup scripts, source photos and credentials. The folder slug must match character.json id. Use the numeric item ID to import from the pack and match its name to the character name. In projects and Comps use characters/<slug>/. Only advertise implemented actions.

```json
{
  "schema_version":1, "item_id":"301", "id":"guide", "name":"Guide", "description":"An editable presenter",
  "skin":"blue", "action":"wave",
  "actions":{
    "wave":{"name":"Wave","description":"Raise an open hand and wave to greet the viewer.","gestures":{"wave":0.5}},
    "blink":{"name":"Blink","description":"Close both eyes briefly and reopen them during a pause.","gestures":{"blink":1}}
  },
  "gestures":{
    "wave":{"min":0,"max":1,"default":0},
    "blink":{"min":0,"max":1,"default":0}
  }
}
```

Each action requires a display name, a nonblank description of the visible performance and its use, and a gestures object. Include the direction of movement or the speaker's intent when applicable. Use distinct IDs for variants. Both list and add return `action_descriptions` indexed by action ID. Search terms may match this text. Update older source packs before repacking.

## Browser SDK

For new actors write `character-importmap.json` beside character.js using the sframe-character-sdk import and corresponding integrity from `sframe sdk-lock --json` (result.import_map). Only for locked=false use the [pack map](character-importmap.json). Verify its URL and integrity against the published bundle. Import named SDK exports directly from its exact versioned HTTPS URL in actor, rig and behavior modules. Do not vendor or regenerate an SDK inside an actor.

When staging the copied actor, merge its imports and integrity into the single inline import map in the Comp head before modules. Preserve Film and other pins. Reject conflicting versions or hashes. The CLI copies files only. Declare character.json and skin/index.json as Film resources, never the import map. Verify the module SHA-256 and the rendered Comp after staging. The first SDK fetch needs network access. Report a missing or mismatched dependency.

Export `createActor(model, index)` from `character.js`. Each call returns a fresh `new PackCharacter({ id: model.id }, model, index, binding, draw)`. Keep its prototype intact. Supply one SDK rig, supported channels and color slots per instance. Set optional `durationSeconds` to a positive number for each action and use `kind` to group motion, expression, secondary or speech. The SDK uses three seconds for actions without a specified duration.

For animated joints implement `binding.sampleRig(rig, time, cue, speech)` and return `rig.sample({tick, ticksPerSecond}, placement, pose)`. Use the exact matrices supplied to `draw(context, time, cue, speech, hit, matrices)` with `drawCanvasRig`. Report visible polygons through `hit(id, points)`. The Library reads the same matrices from `frame.pose.matrices`. To customize joint markers provide `previewJoints` entries with `id`, optional `parentId` and local offsets `x`, `y`.

Verify rest on open, one action, a compatible mix, reverse seek and skin changes. The Library uses `actor.actions(events).toFrames()` and `actor.useSkin(id)`. Keep drawing deterministic and isolate requested gestures when `cue.preview` is true. Enable mouth motion only on speaking actions. Dispose of each sequence and then its actor. The Library player handles this through `player.dispose()`.

The actor owns its `skin/index.json`. A skin may name an `outfit` to choose a garment drawn by the painter using `cue.outfit`.

```json
{
  "schema_version":1,
  "skins":{
    "blue":{"name":"Blue coat","colors":{"coat":"#13505d"}},
    "red":{"name":"Red coat","colors":{"coat":"#922038"}}
  }
}
```

The [character schema](character.schema.json) and [skin schema](skin-index.schema.json) check structure. Pack validation checks identity, referenced keys, inclusive numeric limits and matching color slots across skins. Use unique keys. Keys start with a lowercase ASCII letter and may contain lowercase ASCII letters, digits, hyphens and underscores. The character ID follows the folder rule above. Each JSON file is at most 64 KiB. Changing a skin selects appearance without changing action, time, object IDs or rig. New channels require renderer support. The actor owns units and limits.

Declare the actor definition and skin index in the Comp main element with a hidden data-film-resource and data-clip-asset pointing to its package-relative path. At mount read data-film-text supplied by the worker or load via context.assets.url in a browser. Read once per mount. Do not cache mutable selection globally. Use the action ID and optional gesture overrides at each cue and preserve the ending root displacement when continuing movement. Expose skin names through root.dataset.filmSkins keyed by object ID and apply Film skin choices for that placement or shot.

Document the actual import, rest pose, coordinate system, scale, timing, input fields, actions, sockets, object hierarchy, audio bindings, licensing and limitations. The host does not execute character.js on install. Explicitly bind the exports in the Comp with Film. Review third-party code before importing it.

Validate a release with `sframe characters pack <directory> <new.zip> --json`. For a published character, select the exact source from `sframe library catalog --json` and run `sframe library download . <source> --json` in a test project. Add the ID to a fresh test Comp, then validate and compare snapshots after disabling the source. Previously copied actors remain independent.
