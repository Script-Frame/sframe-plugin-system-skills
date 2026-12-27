---
name: sframe-film
description: Build or revise editable 2D animated films in SFrame Comp with the Film SDK. Use for character design, HumanRig or animal skeletons, interchangeable skins, facial acting, action choreography, camera cuts, and object-targeted edits in Film scenes.
---

# Direct an editable SFrame Film

For creating actors from references, reusing cast members and packaging them, follow [Character](../sframe-character/SKILL.md). Deliver standalone actors as isolated transparent layers first. Composite them over footage or scenery separately.

Before new imports run `sframe sdk-lock --json` from the project root. Take only required imports and corresponding integrity entries from result.import_map. For locked=false follow the legacy instructions in [architecture](references/architecture.md). Stop on invalid locks. Preserve existing dependencies and report the paths and versions of conflicts before upgrading.

Film owns scene direction, camera, rendering and mounting. Reusable actors use the [Character SDK contract](../sframe-character/pack.md#browser-sdk). Pin Film and Character independently in one import map. Use one URL and integrity value per SDK. Never use a Film version to select the Character SDK. Verify the actual exports of each pinned browser bundle and the actor's frame interface before staging a shot. Package subpaths are for bundlers.

Deliver an editable Comp when asked for film production. For a design review or a single Skin request, stay within that scope. Work in the user's language. Keep actor identity, anatomy, artwork and performance independently editable.

For narrative production, verify the [script approval](../sframe-filmmaking/references/script-review.md) before creating assets.

For films rebuild from the approved story using the template only for visual style and techniques. Initialize new films without --template. Follow [Film integration](references/architecture.md#adapt-a-template-for-film) before detailed production and again before delivery. A working template preview alone cannot pass Film review.

For requested scene audio, tie [recorded effects](../sframe-sound/references/recorded-effects.md) to visible contact frames and location changes. Keep character lip sync on the dry voice.

Before designing or adapting a cast, use [face identity](references/face-identity.md). Preserve the requested likeness even when a Chibi template or plugin supplies a fixed example face. Review the rendered cast together before animating all shots.

## Start with the project

1. Read the [Comp contract](../sframe-comp/references/comp-clips.md) for package and media rules. Inspect existing artwork, runtime exports and project settings. For a new Film Comp use the [pinned browser SDK](references/architecture.md). Keep the SFrame Clip host and the Film module separate.
2. For voiced films, lock shots to [measured voice timing](../sframe-filmmaking/references/long-form.md#measure-before-locking-the-cut) after casting. A draft length is an estimate unless explicitly constrained. After a retake update actions, lip sync, camera, captions, cuts and Comp duration together. Preserve existing timing for visual-only edits. Keep the package, actor IDs and unrelated edits. For a new one, initialize once using [architecture](references/architecture.md). Look up a requested template by exact ID for style and techniques only. Never initialize a film from its sample.
3. For recurring designs follow the [character and set bible](references/character-bible.md). Establish the cast, body shapes, reusable wardrobe, props and shot timing. If requested, stop at the character approval stage. For a finished film, follow [scenes](references/scenes.md) and [camera](references/camera.md). For the full workflow and optional style selection follow [filmmaking](../sframe-filmmaking/SKILL.md).
4. Before detailed artwork, prove a pose and one action on the intended rig. Connect selectable parts and wardrobe controls. Verify both rendering and editing with the [acceptance checks](references/validation.md).

## Choose the relevant guide

| Task | Read |
| --- | --- |
| Build a cast or independently editable parts | [Character layers](references/character.md), [Rig](references/rig.md) |
| Design or replace clothes, eyes or a full look | [Skin library](references/skin.md) |
| Walk, gesture, interact or fight | [Behavior](references/behavior.md), [Motion and contact](references/animation.md) |
| React or talk | [Expressions](references/expressions.md), [Dubbing](../sframe-dubbing/SKILL.md) for timed voice work |
| Change a selected object from Preview | [Objects](references/objects.md) |
| Adapt a starting point | [Human](examples/human/guide.md), [Animal](examples/animal/guide.md), [Custom](examples/custom/guide.md) |

Use [sframe-edit](../sframe-edit/SKILL.md) for live edits and [sframe-cli](../sframe-cli/SKILL.md) for saved projects. Report the Comp path, placement when requested, characters and compatible skins, frames actually inspected and outstanding limits. Export video only on request.
