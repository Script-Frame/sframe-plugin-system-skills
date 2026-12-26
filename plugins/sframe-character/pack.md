# Character pack · manifest v2

A project owns editable actors under `characters/<id>/` beside `clips/`. A project actor follows the same file contract as an individual template. Only the distribution pack needs a plugin manifest and license. A Comp gets a separate snapshot under its own characters directory.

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

Each distributed plugins/<slug>/ has a required character.json, skin/index.json, character.js, README.md and a 640 × 360 thumb.webp captured from the actual isolated actor with alpha and no baked background or labels. Use lowercase ASCII letters and digits separated by hyphens. Include all local dependencies, rig/, appearance/ and behavior/ as needed. Avoid hidden files, symlinks, arbitrary setup scripts, source photos and credentials. The folder slug must match character.json id. Use the numeric item ID to import from the pack and match its name to the character name. In projects and Comps use characters/<slug>/. Only advertise implemented actions.

```json
{
  "schema_version":1, "id":"guide", "name":"Guide", "description":"An editable presenter",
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

Use the [public ESM import map](https://cdn.jsdelivr.net/gh/Script-Frame/sframe-character-sdk@v1.0.0/dist/character-importmap.json). Save it as character-importmap.json beside character.js. Import named SDK exports directly from its exact versioned HTTPS URL in actor, rig and behavior modules. Do not vendor or regenerate an SDK inside an actor.

When staging the copied actor, merge its imports and integrity into the single inline import map in the Comp head before modules. Preserve Film and other pins. Reject conflicting versions or hashes. The CLI copies files only. Declare character.json and skin/index.json as Film resources, never the import map. Verify the module SHA-256 and the rendered Comp after staging. The first SDK fetch needs network access. Report a missing or mismatched dependency.

For each SFrame actor export `createActor(model, index)` in character.js. Call `createPackActor` with an SDK rig instance, supported channels and color slots. Construct the rig and the factory from the same runtime build. Return the SDK rig, prepare function, actions and skins together with the actor-specific drawing and object hierarchy. Check this contract for every actor in trusted source tests before packing.

Use one rig per actor instance. The actor can customize proportions, attach props, supply art and choose movement timings. Every draw must evaluate the SDK skeleton with `actor.rig.sample({tick,ticksPerSecond}, placement, pose)`. Pose entries are local joint overrides. For Canvas, use `drawCanvasRig` with the returned matrices to keep artwork and hit geometry together. Release the compiled graph with `actor.rig.dispose()` on unmount. Run source tests for all actors before packaging. A metadata-only validation does not verify execution.

The corresponding skin/index.json belongs to this actor alone.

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

Use `sframe characters pack <directory> <new.zip> --json` and test a trusted ZIP with `sframe characters install <file.zip> --json`. Installation selects that release for the user. Use an isolated SFRAME_PLUGIN_DIR for testing. Add the ID to a fresh test Comp, then validate and compare snapshots after disabling the pack. Previously copied actors remain independent.
