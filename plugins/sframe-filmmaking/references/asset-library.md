# Build reusable assets

Register a canonical ID once in the [production record](production-state.md). Reuse the same definition for repeated appearances. Give simultaneous copies distinct instance IDs and separate state. A skin swap changes the appearance binding while preserving the actor ID, motion and selection.

| Kind | Suggested Comp location | Check before reuse |
| --- | --- | --- |
| character including animals | characters/<id>/ | Rig, neutral pose, action, selectable parts |
| skin including wardrobe | skins/<id>/ | Joint fit, silhouettes, compatible slots |
| environment | environments/<id>/ | Scale, ground and camera anchors |
| prop or vehicle | props/<id>/ | Origin, grips, wheels or occupied seats |
| effect, weather or light | effects/<id>/ or set module | Emitter, depth and timing |
| audio | audio/ | Source, measured timing and intended mix role |

Use the [actual Film package conventions](../../sframe-film/references/architecture.md). Share modules when appropriate. A small decorative detail can stay inside its set. Promote it to a named object when targeted, animated independently or transferred. Keep runtime dependencies in the package. Keep drafts and contact sheets in production notes.

Build in dependency order. Test a silhouette, a contact and a movement before painting variants. For a revision find every scene referencing the changed ID and retest those shots.
