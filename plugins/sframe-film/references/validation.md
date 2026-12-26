# Acceptance checks

For animated Film packages resolve FILM_DIR as the directory containing the installed sframe-film SKILL.md. Check the actual package with Bun before visual review.

```sh
bun "$FILM_DIR/scripts/check-film.mjs" clips/comp/<id>
```

This static check inspects the host, surface, pinned Film import map and direct entry calls without executing the Comp. Additional libraries are allowed. Verify each required technique visibly contributes. Inspect real actor selection and pose changes across seeks. Record the tested actor, ticks and observed result. A static pass cannot establish runtime behavior.

Run from the project root after the last asset or source change. Replace placeholders with real IDs. For a package without Timeline placement use its registered source for capture.

```sh
sframe fingerprint clips/comp/<id>
sframe validate-comp clips/comp/<id> --json
sframe snapshot . --source <source-id> --ticks <ticks> --output <dir> --json
```

Supply comma-separated source ticks. For placed clips also check the scene using --scene and Timeline ticks. Respect trim, placement and speed. For a live project use the authorized [Editor workflow](../../sframe-edit/SKILL.md).

| Check | Evidence |
| --- | --- |
| Timing | First, key action, contact, reaction, either side of cuts and last valid frame. Seek A → B → A and compare pixels and IDs |
| Anatomy | Compare expected visible parts with `listObjects` hits. Pick the eye center, an edge and empty space after scaling and turning |
| Wardrobe | Compare two compatible full sets at one tick, then a single part. Keep joints and the other actor unchanged. Confirm an incompatible set is absent |
| Persistence | For requested placement changes verify reset, undo, redo and reopen in a disposable project. Leave the requested final state intact |
| Presentation | Check framing, readable expressions, grounded feet, attached props, audio sync and absence of diagnostic overlays |

Report failures with the command, frame, actor and missing evidence. Successful validation alone proves neither rendered appearance nor working selection.
