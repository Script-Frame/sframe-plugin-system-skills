# Choose art direction per film

Separate narrative structure, visual treatment and implementation. A style can come from a user reference, a project design, an enabled skill, a selected Comp template or a written brief. A film needs no specific plugin.

1. Honor the user's explicit choice and approved references. When revising, preserve the established look unless asked to change it.
2. From the project root run `sframe skills list --json`. Check enabled entries. The list identifies skills by name and source. For plausible candidates resolve `sframe skills path <name> --json`, adding `--pack <plugin-id>` for duplicate plugin names. Read the returned SKILL.md description and relevant instructions. Never read disabled skills. Check capabilities from the guide rather than inferring style from a name.
3. Match the brief against character proportions, line and material, color, motion, set depth, required technology and editability. Use a narrative guide for writing and a visual guide for art direction independently. A guide can cover both. Only combine compatible directions with clearly assigned responsibilities.
4. If a specifically required pack is unavailable, explain the missing dependency and continue independent planning. Do not silently substitute another style. If no style is specified, choose a coherent treatment based on the script and available assets and state the choice. If the user wants options, show distinct treatments of the same shot.
5. Record a style card in the [production sheet](../assets/production.md). For a plugin record name, plugin ID and version. For a template record the exact ID and required techniques. A style instruction alone never selects a template. Follow the [template contract](../../sframe-comp/references/comp-templates.md) for an explicit template.
6. For films follow the [rebuild contract](../../sframe-film/references/architecture.md#adapt-a-template-for-film). Record which style traits and technologies survive and how each new scene serves the approved screenplay. Compare the opening, a middle beat and the ending to the template and reject recycled sample action.
7. Test a representative frame with a face, a hand touching a prop and the background. Carry the approved card through all scenes. For deliberate changes such as a flashback record a scoped override and the shot that restores the base look.

## Examples of design choices

| Brief | Appearance | Motion and camera test |
| --- | --- | --- |
| Playful chibi comedy | Compact silhouette, small hands and feet, readable eyes | Test a fast double take followed by a held reaction in a two-shot. |
| Cut-paper folktale | Folded shapes, fiber, offset layers and contact shadows | Test a hinge turn and parallax without tearing joints. |
| Ink memory | Variable line weight, negative space and restrained washes | Test a silhouette crossing a wash while the face stays readable. |
| Mechanical adventure | Rigid panels, visible pivots and directional light | Test weight transfer and a locked grip during a camera move. |

These examples are open-ended. Newly enabled guides use the same lookup. Recheck availability when resuming production. Keep the same character IDs and cue IDs across a visual restyle. Refit the rig if proportions require it.
