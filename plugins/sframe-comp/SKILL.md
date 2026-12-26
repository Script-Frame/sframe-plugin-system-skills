---
name: comp
description: Create or revise a seekable SFrame Comp Clip from HTML, CSS, and JavaScript. Use for multi-video edits, footage analysis, rough cuts, animations, scenes, visual sequences, and Comp templates, including Papercraft and captions timed inside a Comp.
---

# Create an SFrame Comp Clip

Deliver a package under `clips/comp/<id>/` containing `index.html`, `style.css`, `animation.js`, and the assets the Comp owns. Use the [Comp package contract](references/comp-clips.md) for the template metadata, graphics dependencies, media cues, and output format.

For multiple videos, automatic shot selection, trimming or a rough cut, follow [footage editing](references/footage-editing.md).

For a Live Comp URL run `sframe comp live <id> --json` from the project root.
Read the first line and return the complete result.url including its private
fragment to the requester. Keep the process running while viewing. It serves
one saved Comp locally for 1 hour without Desktop or MCP.

For a film, start with [filmmaking](../sframe-filmmaking/SKILL.md) to plan the script, style and shots before initialization. For narrative films wait for explicit approval of the current screenplay before production.

Classify the deliverable before choosing an initializer. For animated films, including template-based films, apply [Film integration](../sframe-film/references/architecture.md#adapt-a-template-for-film) even if the template preview uses only a graphics library. **For animated films use templates as style and technique references only. Read the guide by ID and initialize a fresh Comp without --template. Rebuild all authored content from the approved story.**

**For narration or dialogue, derive Comp duration from [measured voice timing](../sframe-filmmaking/references/long-form.md#measure-before-locking-the-cut).** Measure selected recordings first. The draft runtime and template length are provisional. Use the measured interval for --duration-ms and data-clip-duration-ms. Recalculate shot boundaries, captions, animation and authorized Timeline placements after a retake. Respect explicit exact lengths and maximums.

For a new Comp, run `sframe comp init <id> --name "Display name" --duration-ms <ms> --json` from the project root. Preserve the single blocking `script[data-sframe-sdk]` in the head and the direct `body > [data-clip-api="1"][data-clip-kind="comp"]` root. Edit the files at `result.package` and use `result.source` for later Timeline placement. For an existing Comp, edit its existing package.

For a non-film template Comp or an explicit sample copy, run `sframe comp init --template <template-id> --json` to create its editable source package. Use the exact three-digit ID from Library, including the leading zeros. For a different ID for the new clip, run `sframe comp init <clip-id> --template <template-id> --json`. The template's authored duration applies unless you set `--duration-ms`.

For Film SDK work, read [sframe-film](../sframe-film/SKILL.md) before initialization. Its SDK helper invokes Comp init internally. For targeted notes verify [object identity](../sframe-film/references/objects.md) at the requested frame.

For recorded effects use the [sound catalog workflow](../sframe-sound/references/recorded-effects.md). Keep selected media inside the package and preserve the voice clock. Avoid duplicate audio in the Timeline.

## Third-party libraries use a CDN

Load every third-party JavaScript library from a versioned HTTPS CDN URL. Declare the library and all remote files it imports with SHA-256 integrity in `index.html`. Reuse the same pinned URLs across Comps. Keep `animation.js` as the Comp entry. For Three.js, import `three` in that module using the HTML import map. Use this rule for new Comps, template adaptations, and the Library preview packages. [Dependency declarations](references/comp-clips.md#es-modules-with-an-html-import-map)

The skill stores graphics license notices under `references/licenses/`. Template guides and previews come from the installed template packs.

## Choose the style

- To list templates in a project, run `sframe comp templates --json` or `sframe captions templates --json`. They read enabled template packs. If the project has an empty catalog, install a template pack in Settings → Plugins. [Template galleries](references/template-gallery.md) Use the returned IDs when recommending templates.
- To read a guide, run the same command with the exact three-digit ID and open `result.guide`. Read linked files relative to that guide. If an ID occurs in several packs, identify the user's intended pack and pass `--pack <plugin-id>`. For sample copies only, use the `plugin_id` and `version` from the guide lookup with `sframe comp init --template <ID> --pack <plugin-id> --version <version>` to create from the same copy.
- Use the exact ID from the [template catalog](references/comp-templates.md) in the CLI, and read the selected template's `guidance.md`. If the user describes a style or gives a name, resolve that description to a catalog ID before calling the CLI. Use the [gallery](references/template-gallery.md) to compare previews.
- Treat the selected guide's `technique` list as required. Assign each technique to a visible layer, use the actual library or browser API in the Comp, and verify its output. Apply this rule to Library previews as well. See [the technique contract](references/comp-style-guides.md#read-the-technique-list).
- For layered paper and pop-up scenes, read the [Papercraft guide](references/papercraft.md). For other rendering approaches, choose a library using the [graphics guide](references/comp-graphics.md).
- For captions rendered inside the Comp, choose a [subtitle template](references/comp-templates.md#caption-templates) independently of the scene style. Use cue times from the final dialogue or narration.
- For speaking characters, use [sframe-dubbing](../sframe-dubbing/SKILL.md) to align each selected voice take with facial expression and listener reactions. Keep the face deterministic under `renderFrame({ timeTicks })`.
- Before writing the scene, turn the selected guide's visual direction, layout, motion and review sections into a short list of required details and observable checkpoints. Carry those details through to the final frame. For a Library preview, follow the [preview authoring and capture workflow](references/template-previews.md).

## Author and verify the package

1. Set the requested canvas size and aspect ratio. Use the resolved performance duration for voiced work and the agreed visual duration for silent work. Keep shots, characters, props, and cues that belong to one sequence inside the Comp. Make separate packages for pieces the user wants to move or trim independently.
2. Use `export default SFrame.defineClip({type, mount, renderFrame})` in `animation.js`. Return per-placement state from `mount` and read it in `renderFrame({state, timeTicks, params})` and optional `dispose({state})`. Compute the complete frame from the requested source tick, with state scoped to each mount. Verify that seeking directly to a tick and returning to it from another tick produce the same result.
3. Keep authored code and clip-owned assets in the package. Follow the [media cue rules](references/comp-clips.md#place-media) for local video and audio. Load third-party JavaScript from the CDN according to the Comp contract.
4. While editing a Comp already on the open Desktop Timeline, save the package files to preview changes. The editor tests the draft and keeps the last working preview if a change fails. Fix the reported source and save again. Do not rewrite project.json or regenerate the fingerprint on every save. Run `sframe fingerprint <package-directory>` after the final source edits and `sframe validate-comp <package-directory> --json` before adding a placement. Use the [acceptance checks](references/comp-clips.md#acceptance-checks) to verify the actual frame output in Preview and the export worker.

Return the Comp's package path and verification results. Use [sframe-edit](../sframe-edit/SKILL.md) for Library registration and live Timeline placement, and [sframe-cli](../sframe-cli/SKILL.md) for CLI placement, capture, and export.

## Verify WebGL frames

For an active editor project with authorized MCP access, use `sframe_preview_capture_frames` to verify the requested source or scene. For CLI work, use `sframe snapshot`. If WebGL context creation fails, report the exact error, capture route and unverified frames. Do not infer a permissions issue from a graphics error alone, change permissions, or rewrite the Comp to hide the failure.

## Share a playable source

For a playable preview in the open Desktop project, follow the [Editor MCP link workflow](../sframe-edit/references/editor-mcp.md#playable-comp-links). Keep the complete URL and the attachment alive for the viewer. Creating a link does not verify the rendered frames.
