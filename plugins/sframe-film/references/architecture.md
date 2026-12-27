# Comp and Film runtime

For new Film Comps use the [published browser module](https://github.com/Script-Frame/sframe-film-sdk) with the Film URL and integrity returned by `sframe sdk-lock --json` in result.import_map. Only for locked=false use the [pack map](film-importmap.json). Keep the blocking data-sframe-sdk host from Comp init. Merge the Film imports and integrity into one inline head script of type importmap before the animation module. Keep unrelated entries intact. The browser import name is exactly `sframe-film-sdk`. Subpaths mentioned in the guides identify development modules. Never copy the SDK into each Comp.

```js
import { mountFilm, createCanvasRenderer } from "sframe-film-sdk"
```

Use compileFabric(clock, fabric) for tick-based simulation or compileRigFabric(config, boundary) for rig cloth. Test the complete document over HTTP(S) without Editor globals, with media byte range support. The first visit requires access to the pinned CDN URLs. Direct file:// access may block modules or assets.

Use one canvas marked `data-film-surface`. Mount a separate Film renderer for each placement, await renderAt on the host tick and signal, forward inspectRegion and dispose the instance on teardown.

For a Film graph, initialize createFilmCore from sframe-film-sdk/film-core once. Load a pinned sframe-lego-pack v1 with loadLegoPack from sframe-character-sdk/lego-pack, then create a workspace and createFilmPreview from sframe-film-sdk/film-preview. Sample at the source tick on every seek and after a committed edit, including while paused. Keep the previous image on failure, report issues, and dispose on unmount. The stage emits data for the Comp renderer. A workspace edit in memory does not persist to the Comp.

If the extracted Film SDK contains examples/rigs, use `bun /path/to/examples/init-film.ts <id> "Name" --rig <key>` for a requested rig study. Keys are human, face, hand, foot, quadruped, cat, dog, rabbit, fish, bird, snake, insect, octopus and robot. This helper invokes comp init. Only the right actor is selectable. The skeleton on the left is a diagnostic drawing. For a narrative film, keep the actor and schedule and mount in the film scene without the diagnostic split view. For birds, insects, snakes and octopuses, the SDK modules bird-rig, insect-rig, snake-rig and octopus-rig supply BirdRig, InsectRig, SnakeRig and OctopusRig. RobotRig extends CharacterRig.

## Adapt a template for Film

Apply this contract to animated Film Comps, including narrated stories created from a numbered template. Generic title cards, standalone template previews and footage-only edits do not require Film. Use the [measured film duration](../../sframe-filmmaking/references/long-form.md#measure-before-locking-the-cut) for the finished Comp. **Templates are references only. Rebuild the film from the approved script.** Record the selected ID, pack and version. Read the guide and inspect its preview for visual language and required techniques. Initialize a fresh package without --template. Retain required graphics libraries and the style. Author the cast and individual likenesses, environments, props, blocking, camera, cuts and sound from the story. Copying the demo, recoloring it, changing labels, swapping voices, or repeating a sample loop fails acceptance.

For existing template code, inspect the entry before extending the animation. Preserve the user's content, assets and locked timing. Retime provisional cuts to the selected takes. Rebuild stock scenes in place, move authored set drawing into the scene layer, replace the preview loop with tick sampling and bind actors and actions to Film. Retire the previous playback path. Prove one real actor can be selected and moves correctly on seek before repeating the pattern across shots.

| Owner | Responsibility |
| --- | --- |
| Clip SDK | Keep the host, one Comp root, one module entry and the placement clock. |
| Film SDK | In animation.js directly import and call mountFilm from sframe-film-sdk. Drive real shots and actor poses through the mounted instance. Return or await instance.renderAt(timeTicks, params, signal), forward inspectRegion and dispose the instance. Bind selectable actors, parts and props to their actual visible transforms. |
| Scene libraries | Use Three.js for a 3D set, PixiJS for particles, GSAP for a paused timeline or other compatible libraries. Retain required template layers. Follow the [CDN contract](../../sframe-comp/SKILL.md#third-party-libraries-use-a-cdn). Merge pinned module entries without replacing Film or shadowing its import. |

For example, render a Three.js background to its own canvas behind the transparent Film surface. Sample its camera, effects and character contact points from the same source tick. Synchronize projection with the Film camera. Keep both layers at the authored resolution, resize them together and release each placement's resources. Avoid free-running clocks, duplicate actors and duplicate audio. A blank Film layer over an independent animation fails review.

Run [Film acceptance checks](validation.md) after adapting the first shot and after final assembly. If a template cannot satisfy both contracts, identify the specific conflict before proceeding. Never silently omit Film or a required library.

## Initialize once from the project root

| Input | Entry |
| --- | --- |
| Existing package | Inspect index.html, animation.js and the runtime exports in place |
| Selected Library template | Read `sframe comp templates <three-digit-id> --json` and its guide. Run `sframe comp init <id> --name "Title" --duration-ms <ms> --json` once and merge the Film map |
| Extracted SDK with Bun | Run `bun "$FILM_SDK/examples/init-film.ts" <id> "Title"` where FILM_SDK is the extracted directory. This creates the film-2d starter. Use --rig only for studies |
| Without SDK helper | Run `sframe comp init <id> --name "Title" --duration-ms <ms> --json` and add the pinned import map |

Use the requested design size. Match root metadata and the shot plan to the measured audio and intentional silent beats. Replace provisional helper durations before delivery. Keep the SDK host script from init. Check which named exports the actual browser bundle includes. Check the published symbols before authoring.

Recommended layout for a multi-actor production, adapted to the actual scene complexity.

```text
index.html             full clip document, resources and media
style.css              stage framing and shared styles
animation.js           defineClip, mount, renderFrame, inspectRegion, dispose
film.js                create cast once, assemble shots, sample at source ticks
characters/<id>/       rig.js, appearance.js, behavior.js
skins/<skin-id>/       index.html and style.css
skins/catalog.js       collect declared resources for the cast
props/<id>/            separate reusable object templates
environments/          background, midground, foreground
shots/                 staging, camera, actions and timing per shot
```

Each object HTML file is a template fragment. Only the Comp entry is a complete document. Use the [skin contract](skin.md) for flat artwork bound to an existing rig and the [rig contract](rig.md) for nested custom anatomy.
