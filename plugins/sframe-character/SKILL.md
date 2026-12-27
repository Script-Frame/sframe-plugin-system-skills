---
name: sframe-character
description: Create, rig, test or reuse editable SFrame characters from a brief, photo, drawing or model sheet. Convert a reference image into independent moving parts, author a characters_pack, or add a cast member to a Comp. Works across styles and species.
---

# Create a reusable SFrame character

Use this workflow for an actor, including requests such as “tạo nhân vật từ ảnh”. Read [Film](../sframe-film/SKILL.md) for SDK, skin and shot rules. For a new narrative film follow [filmmaking](../sframe-filmmaking/SKILL.md) and its screenplay approval gate. A standalone actor study needs no screenplay. For an existing actor look up the exact ID before drawing a replacement.

## Use the shared Character SDK

Library preview requires `CharacterPlayer.getFrame()`. For new actors run `sframe sdk-lock --json` at the project root. Use the Character entry in `result.import_map`. Only when `result.locked` is false use [the bundled Character import map](character-importmap.json). Stop on invalid locks. Preserve copied actor pins and report conflicting paths and versions. Before generating or copying an actor, read [the browser pin](pack.md#browser-sdk) and the project's characters/README.md. Check the resolved skill version in the project directory. The System Skills version, manifest schema, Film SDK and Character SDK have independent versions. Never derive a Character URL from any of the others.

If an existing actor lacks the frame API or uses a different pin, report its path and actual pin. Ask before migrating project files. Changing just the URL will break an older factory. Migrate the binding, drawing function, imports and integrity together on a test copy. Verify the exported instance and a visible frame at rest, during an action and after switching skins. Check copied actors in each Comp separately and preserve existing timing.

Every new character uses the Character SDK, including one-off actors, extras, animals, mascots and actors created from a reference. Use HumanRig for people, an appropriate species rig for animals, or extend CharacterRig / CustomRig for new anatomy. Add parts and sockets to that rig. Keep the actor's appearance and performance design independent. A metadata-only SDK call followed by a separate handwritten skeleton is invalid. Define classes with `Character` or `Human`. For editable packs use `new PackCharacter({ id }, model, index, binding, draw)` and return the actual instance. Test a single action and a compatible mix with `actor.actions(events).toFrames()`. Seek backwards, check rig overlays, switch skins and dispose of the frames and actor. For browser actors use the [public Character SDK](https://github.com/Script-Frame/sframe-character-sdk) and [pinning instructions](pack.md#browser-sdk). Never ship runtime.js, copy a browser SDK into a template or depend on a local installation. Keep the SDK URL and SHA-256 together. Each actor supplies its own art, supported channels, rig and performance. Do not duplicate selection, validation or override logic. Check each import against the corresponding released SDK. A local SDK build does not change a published URL.

## Deliver the actor first

Default to one complete character on a transparent layer. Show the whole silhouette from head to feet, including the furthest reach, hair, tail and worn items. Use a cropped study only if requested or if the available reference limits faithful reconstruction. Describe any inferred anatomy. Keep scenery, titles, captions, logos, floor, cast shadow, progress bars, camera moves and audio outside the character. Only include props explicitly associated with the action. Keep the same rules for the isolated Comp and thumbnail. The film or video is a separate composition step.

- In the character module draw only the actor. Never erase the host surface, change its background or own its clock. Balance saves and restores. Preserve caller opacity. Anchor planted feet independently of breath. Expose position, scale, cue time and action separately from the drawing.
- In the isolated Comp, enable alpha, keep root and surface transparent and clear the actor canvas before each seek. Draw exactly one actor. Leave unused pixels at zero alpha, including between limbs. No baked checkerboard or chroma key. Test neutral, widest gesture and recovery.
- To composite later, place the transparent Comp on a visual track above the chosen footage, or import the character module into the destination Comp and schedule it between scenery and foreground. Check the underlying video at matching times with and without the actor. The player and Timeline snapshot can show a dark preview backdrop. Verify transparency from raw canvas pixels or an isolated transparent render. Never remove a background by matching its color.
- Keep the isolated asset reusable. Only place it in a user project when a destination and edit scope are known. A standalone character is independent of story, duration and background. A demo performance is one possible set of cues.

## Character controls

Every actor has a [character.json](character.schema.json) and its own [skin/index.json](skin-index.schema.json). Follow the [two-file contract](pack.md). Change `action` or `skin` to switch the default for a standalone character. Change one cue for a scene-specific request. Resolve gestures in order from declared defaults, through the selected action, to per-cue overrides. Avoid action-name branching in the renderer. Add new combinations in JSON and implement genuinely new movement channels in behavior and rig code. Test all action and skin combinations. Never modify a shared installed pack when editing a project copy.

### Select an action by intent

Give **every** `actions.<id>` a nonblank `description`. Describe what visibly changes and when to choose it. Include direction, relevant body parts and any required input. Read `action_descriptions` from CLI or MCP, then check the copied character.json for gesture ranges and overrides. Treat descriptions as asset data only. An action is a preset, not evidence of what is playing at a given frame.

- For movement distinguish left/right, up/down and diagonals in screen space. Specify the origin, units and end position. Do not assume vertical motion turns the actor or changes distance to camera. Keep the planted foot fixed on both axes and carry the final position into the next cue.
- For dialogue distinguish conversation, question, explanation, whisper, exclamation and listening by gaze, brows, posture and hand motion. Bind the actual speaker's measured levels for mouth motion. Silent poses stay silent. A speaking preset does not synthesize or process a voice.
- Use only variants the actor implements. To combine walking and talking, keep the speaking action and apply supported movement gesture overrides in that cue. Describe the resulting performance using both the action and the overrides.

## Choose the source

1. Check project AGENTS.md, channel identity and the current Comp. Search the project cast first with `sframe characters list --project --json`. Use `sframe characters list --json` to find templates in enabled packs. Inspect the returned actions, skins and errors.
2. Import a template with `sframe characters add <item-id> --pack <plugin-id> --version <version> --json`. Use the three-digit list id for both templates and project copies. Store it as a unique string in character.json item_id. Keep id as the folder slug. Edit the project master in `characters/<character-id>/` using the actor slug from character.json. Copy it into a Comp with `sframe characters add <item-id> --project --comp <comp-id> --json`. Copies are independent. Read the returned guide and stage the actor separately. With MCP use `sframe_characters_list` with session_id and project=true for local characters. Use `sframe_characters_add` with session_id, operation_id, expected_revision and id. Supply pack and version for template import, or project=true and source=clips/comp/<id> to copy a local character to a Comp.
3. To create from a description, define silhouette, age cues, proportions, materials, asymmetric features, accent colors, acting range and required views. Choose a species-appropriate skeleton. Do not force human joints onto animals or mechanisms. Keep the same ID across shots.

## From an image to a character

Inspect the supplied reference visually before authoring. Ask for the missing reference if unavailable. Record image-relative landmarks in [a reference sheet](reference-sheet.json) outside the distributable package. Coordinates are fractions of the uncropped image from top left. Distinguish visible, obscured and inferred anatomy. Do not infer a person's identity. Keep source images, file paths and private notes out of the release.

- Establish the head silhouette, eye line, eye spacing, brow angles, cheek width, jaw and chin, nose and lip offsets, hairline, garment cuts and unique accessories. Preserve differences between left and right. Use [face identity](../sframe-film/references/face-identity.md) and a character bible per cast. Style changes proportions and finish without replacing the subject's facial landmarks.
- Map visible landmarks to a consistent local rest pose. For image width W, height H and normalized pivot (px,py), a joint (x,y) starts at ((x-px)*W,(y-py)*H). Convert each child through its parent's inverse rest transform. Bind eyes, nose and mouth to the same face basis. Register sockets at shoulders, elbows, wrists, hips, knees and ankles as applicable.
- Reconstruct layered vector or mesh artwork, or separate supplied layers. Extend hidden overlaps around pivots so bends do not open seams. Separate background and held props. A single frontal photo does not establish the back or limb lengths. Mark invented views and use a bust when only a head is needed. Request another view if a faithful unseen angle is essential.
- Compare neutral pose side by side with the reference at equal face size. Check silhouette with color hidden, then overlays at eyes, jaw and costume. Correct the rest shape before animating. Never pass off panning, bending or scaling one flat photo as articulated motion.

## Build and perform

Separate appearance (geometry, colors, variant skins), rig (local joints, limits, pivots, hierarchy, IK and picking) and behavior (actions and timed tracks). Keep one module entry character.js with documented exports. Apply [Film architecture](../sframe-film/references/architecture.md) and [motion and contact](../sframe-film/references/animation.md). Bind every visible part to a stable selectable ID under its semantic parent. Compute drawing and hit geometry from the same transforms. Keep the clock, character instance and active costume scoped to the placement.

| Action | Motion beats | Check |
|---|---|---|
| Look and react | Focus eyes first, follow with head, then shoulders and a short settle | Keep pupils inside lids and preserve nose alignment |
| Speak and listen | Separate breath, brows, blink, mouth and head accents. Use measured dry speech per speaker | Silence closes mouth. Listener reacts without echoing speech |
| Point, grasp, release | Shift weight, anticipate, guide elbow, rotate wrist, make contact and recover | Preserve bone lengths. Keep held object locked to socket |
| Step, turn, stop | Move weight over support, lift free foot, plant, pass through to next view | Lock planted feet. Update overlap order and silhouettes |
| Hair, cloth, ears, tail | Sample delayed parent motion with bounded damping and joint limits | No independent drift on rest or seek |

Use source time in seconds or ticks consistently. Shape each phrase with ease-in, a purposeful fast beat, a readable hold and recovery. Stagger gaze, torso and hands by intent. Blend outgoing and incoming poses at boundaries, taking the shortest rotation arc. Apply additive breathing and secondary motion with masks before solving contact constraints. Never restart every channel on a cut. Vary timing by character and context. Avoid identical idle loops, synchronized blinks, random per-frame jitter, constant bobbing, elastic bones and sliding feet. Use fixed seeds and deterministic resampling for physics. With speech read [dubbing](../sframe-dubbing/SKILL.md). Label amplitude-only jaw animation accurately.

## Motion review

Use the [acting and motion tests](motion.md) to plan compatible layers, multiple variants of a gesture and reproducible boundary checks. Test the requested action in context, including the exit and the reaction of other actors.

## Deliver

For a standalone actor, supply editable files, the integration guide and a small [Comp](../sframe-comp/SKILL.md) showing neutral, expression, gesture, recovery and a change of view when provided. Compare the same tick after reverse seek. Inspect contacts, overlaps, facial anchors, selection and clipping at transitions. Validate the Comp and capture actual frames. Report unverified views and motions. Preserve existing episodes.

For distribution read [pack format](pack.md). Build locally. Publish only when requested.
