# Author a seekable Comp Clip

Use this contract to author a Comp package for an SFrame project.

## Inspect a Film rig

Inspect sampled joints in the Film SDK at contact poses and across cuts. Comp Properties provides Basic and Speed. Pause Preview and Shift-click registered parts to check object IDs. Film SDK `sampleCharacter` supplies joint groups automatically. For custom groups use `rigJoint: true` at the actual joint origin and parent them to the corresponding joint chain. Use the same pose data as the artwork. Never estimate bones from artwork bounds.

## Comp deliverables from creative skills

For finished content created or reconstructed for an SFrame project, deliver a validated package under `clips/comp/<id>/` with `data-clip-kind="comp"`. Count the delivered Comp packages or Library sources when reporting completion. For a single film, keep characters, props, sets, shots, and any audio and captions tied to the film inside one Comp. Give separately editable scenes or shots their own Comp packages when requested. User-supplied source footage and independent media can keep their native clip types as supporting assets.

Honor planning-only requests, edits to existing clips, and requests to prepare individual media assets at their requested scope. Register the Comp in the project's Library when delivery is for an existing project, and place it on the Timeline when placement is authorized. Provide the resolved source and, when placed, the scene, position, and duration. Export a video when requested.

## Set package boundaries

- Give each shot that the user wants to move or trim independently its own package. Group internal layers and cues that move together in one package.
- Use the existing scene's canvas and timing constraints when authoring for a known placement. Expose requested per-placement inputs through `renderFrame` parameters. [Placement contract](../../sframe-edit/references/timeline-tracks-clips.md#timeline-projects)

## Build the package

- When the brief specifies a template, use the [Comp template catalog](comp-templates.md) to open its guide. Apply every technique it lists to a visible layer and adapt its source examples to the requested content. Follow the [technique contract](comp-style-guides.md#read-the-technique-list).
- Put the package at `clips/comp/<name>/` next to the project's other clip packages. Set the placement's `source` to that directory.
- Preserve the full HTML document produced by `sframe comp init`. Keep exactly one blocking `<script data-sframe-sdk>` with its original pinned `src`, `integrity` and `crossorigin="anonymous"`, `<link rel="stylesheet" data-clip-style href="./style.css">` and `<script type="module" data-clip-entry src="./animation.js"></script>` in the head. Use one direct body child `<main data-clip-api="1" data-clip-kind="comp">` with a nonempty `data-clip-name`, positive integer `data-clip-width`, `data-clip-height` and `data-clip-duration-ms`. Only this root and its descendants render in SFrame. Never nest a second clip root. Run `sframe fingerprint <folder> --json` then `sframe validate-clip <folder> --json` before project validation.
- Choose a browser-ready CDN artifact using the [graphics library guide](comp-graphics.md). Load third-party JavaScript from pinned HTTPS URLs. Declare each dependency in the HTML `<head>` with SHA-256 integrity and keep the timeline state for each placement inside `mount`.
- The template's module entry remains `./animation.js`. Import an ESM library there using a versioned HTTPS file URL or its exact import-map key. The Comp entry owns `mount` and calls the library to draw the requested tick.
- Keep models, textures, video, fonts and narration owned by each clip inside its package. SFrame uses the same verified JavaScript bytes for Preview and export workers.
- Run `sframe fingerprint <package-directory>` after the final source or asset edit. Run `sframe validate-comp <package-directory> --json` before adding a placement. Then execute the acceptance checks for resource loading and rendering.

### Classic script with a browser global

Use this syntax for a browser distribution that exposes a global. Scripts load in document order before `animation.js` mounts. GSAP in this example is available as `gsap` in the module. Keep the tween or timeline itself inside `mount`. Because globals are shared by the scene, use the same version for all Comp clips that use the same global. Place script declarations in `<head>` and use the exact HTTPS URL and SHA-256 SRI value.

```html
<head>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js"
          integrity="sha256-lsAbgfRKMpDitFMvVeLJU0sq3EMnOhnzdWsstB8P0LY="
          crossorigin="anonymous"></script>
</head>
```

### ES modules with an HTML import map

In `animation.js`, import the library by its versioned HTTPS URL or its import-map key. In `<head>`, use one `<script type="importmap">` with the SHA-256 SRI for every HTTPS file in the module graph. To import by a bare name such as `three`, add an exact name-to-URL entry to the `imports` table. Remote modules can import declared dependencies by absolute HTTPS, relative path, or same-origin root-relative path. Choose a browser-ready ESM artifact that resolves its own bare dependencies and use final URLs that respond directly. First use needs access to the CDN. Later loads can reuse the verified module cache.

```html
<head>
  <script type="importmap">
  {
    "imports": {
      "three": "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js"
    },
    "integrity": {
      "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js": "sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=",
      "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js": "sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8="
    }
  }
  </script>
</head>
```

```js
import * as THREE from "three";
```

Generate an SRI value from the exact response body with `printf 'sha256-' && openssl dgst -sha256 -binary library.js | openssl base64 -A`. The file used to compute the hash stays outside the Comp package. SFrame caches each verified download by hash. [HTML import maps](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script/type/importmap) · [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)

## Use one source clock

Use `export default SFrame.defineClip({type, mount, renderFrame})` in `animation.js`. Return per-placement state from `mount` and read it in `renderFrame({state, timeTicks, params})` and optional `dispose({state})`.

1. Initialize data, decoded assets, canvas, and library instances in `mount`. Scope DOM queries to `root`. Keep mutable animation state inside the invocation of `mount` so two placements of the same source are independent.
2. Derive every visible state from `timeTicks`, `params`, and local assets. Convert to seconds using `timeTicks / ticksPerSecond` at the library boundary. Preserve fractional ticks. Core has already applied the source offset. Upcoming interval boundaries and visibility changes must be computed by direct comparison with the current time.
3. If the frame needs asynchronous work, return a Promise that resolves when the target media is ready and the draw calls are done. Surface an error with the missing resource or unsupported API. A fixed delay is not evidence that the requested frame is ready.
4. Release owned resources in `dispose` when the runtime calls it. Keep rendering valid if the same instance later receives another active time.

```js
function createScene(root, { ticksPerSecond }) {
  const title = root.querySelector(".title");
  if (!title) throw new Error("Missing Comp title element");

  return {
    renderFrame({ timeTicks, params }) {
      const seconds = timeTicks / ticksPerSecond;
      const progress = Math.max(0, Math.min(1, seconds / 0.75));
      title.textContent = params.title ?? "City at dusk";
      title.style.opacity = String(progress);
      title.style.transform = `translateY(${(1 - progress) * 24}px)`;
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
```

The frame must match when sampled directly, after A → B → A, after changing parameters at the same tick, and in a fresh worker. Drive CSS or WAAPI motion explicitly from the requested time. Wall-clock time, free-running CSS animations, `requestAnimationFrame` drawing loops, accumulated deltas, and unseeded randomness must not control visible state. For generative content, derive values from a seed and stable element identifiers or precompute samples and query by tick. For stateful physics or particles, use deterministic samples or fixed-step checkpoints that can restore any requested frame.

## Integrate graphics libraries

Use the [graphics library guide](comp-graphics.md) to select a library and a seek strategy. Check the exact renderer, shader or decoder features the Comp needs. Keep the stage marked unverified until both Preview and worker produce the requested frames.

## Place media

- For timed video use `<video id="take" data-sframe-video muted playsinline src="./take.mp4" data-start="1" data-duration="2" data-media-start="0.5"></video>` inside the Comp root. Give each cue a unique ID. Use local files inside the package. Start and positive duration are required in seconds with millisecond precision. The optional source offset defaults to zero. Keep the cue within the Comp and source duration. Overlap videos with CSS for picture-in-picture. The host manages display, playback and seeking before renderFrame. Do not call play(), change src, write currentTime or apply placement speed again.
- Keep `muted` on the element. Add `data-has-audio="true"` to include its original audio through the mixer. Avoid duplicating that audio. Silent footage may use `loop` to wrap at EOF until the cue ends. Never combine loop and source audio or use autoplay.
- To use a texture, save context.media in mount state. Inside the active interval [start, start + duration), call `const image = await state.media.frame("take", signal)` in renderFrame and close the bitmap in finally. Older unmarked muted videos on the host remain author-controlled. Preserve their existing seek logic unless explicitly migrating them. Verify new behavior with the current host or locally built web SDK. The older published CDN SDK may differ.
- For sound that moves and trims with the Comp, declare `<audio id="narration" src="./narration.wav" data-start="1.8" data-duration="5.84"></audio>` inside the clip root. Use unique cue IDs and files within the package. Timing is in seconds with millisecond precision. Optional `data-media-start` sets the source in-point and defaults to zero. Core applies the placement’s constant speed to both graphics and cue playback. Keep cue times in source seconds and use the SDK source clock without multiplying by speed again. Keep `autoplay`, `loop`, `muted`, and JS calls to `play()` out of the audio cue.
- Keep narration or music that users need to select and edit separately on Timeline Audio Tracks. Bundled Demo scene `signal-narration` demonstrates one Comp with an internal voice cue.

## Acceptance checks

Run checks on the actual `project.json` and scene containing the Comp. A standalone library sample verifies the API in isolation.

1. After package validation, validate the actual placement with `sframe lint project.json --scene <scene-id> --json` and `sframe timeline project.json --scene <scene-id> --fps <fps> --json`. Confirm the source path, duration, and source in-point.
2. In Wry Preview, visit the start, motion peaks, media cue boundaries, and last visible frame. Scrub forward, backward, and directly to the same frame. Verify trim, split, and two placements with different params. Where audio is used, inspect sync at the cut. For a file-based Wry check, use `sframe snapshot project.json --backend webview --scene <scene-id> --at <scene-time-in-seconds> --output <dir> --json`.
3. Capture the same times through [SFrame MCP](../../sframe-edit/references/mcp-capture.md) when the project is open in the Editor. This exercises the actual module, `mount`, and `renderFrame` in the export worker. For a standalone CLI render check explicitly set `SFRAME_CAPTURE_WORKER` to the built `sframe-engine-worker`. The CLI `check --determinism` exercises Wry's initial-frame round trip.
4. Compare one-worker and multi-worker renders at the same FPS and resolution using their PNG frames or decoded RGBA. Compare Preview and worker at matching indices for content, timing, compositing, and visible drift. [Frame comparison](../../sframe-cli/references/frame-comparison.md)
5. If a check fails, fix the cause and rerun the failed stage before delivering the clip. If a stage is blocked, report the package, scene and clip ID, library version, runtime, frame or tick, and the specific error. Mark the Comp as unverified until that stage passes.

## Optional region inspection

Give inspectable DOM or SVG elements stable `data-sframe-object` IDs. The worker reports overlapping bounds. For custom renderers expose a synchronous method beside renderFrame on the mounted instance.

```js
inspectRegion({ timeTicks, polygon, viewport, coordinateSpace, clipId }) {
  // Query the scene already drawn at clip-local timeTicks.
  return objectsInScenePolygon(polygon, viewport).map(o => ({
    id: o.stableId, renderer: o.renderer
  }))
}
```

Implement objectsInScenePolygon in the Comp. polygon holds four [x,y] pairs in scene pixels, top left origin. coordinateSpace is "scene". Map through the actual placement and camera before testing paths, sprites or projected meshes. For Canvas retain drawing geometry, for PixiJS use transformed sprite bounds, for Three.js or Babylon.js use projection or picking. Do not advance time, draw again, fetch or mutate objects. Return [] when nothing matches. Limit each string to 128 characters and keep all layers together within 64 candidates. Author hints and bounds need visual verification. Rendering and seeking work without this hook.

For inspection, emit one stable ID per object and renderer within each placement. Keep each hook response within 64 entries. The worker keeps authored evidence first and deduplicates matching renderer and ID pairs. Test a central selection, an edge overlap whose center misses, and a disjoint region at the same tick. For PixiJS use current world bounds, for Three.js and Babylon.js narrow the selected region to projected geometry before ray testing, and for custom shaders use explicit picking data. A single center ray can miss a partial selection. Bounds do not prove visibility through masks or occlusion.

## Film objects and inspection

For Film SDK characters, follow [sframe-film](../../sframe-film/SKILL.md). Start with [runtime and scaffold](../../sframe-film/references/architecture.md), [selectable objects](../../sframe-film/references/objects.md) or [skin binding](../../sframe-film/references/skin.md) as appropriate. For a regular Comp with an object note, verify the selected ID and frame using its existing renderer.
