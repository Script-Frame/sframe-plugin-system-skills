# Preserve characters and sets across shots

For recurring actors or locations keep a character-bible.json alongside the production sheet. Use the [schema](character-bible.schema.json) and [example](example-character-bible.json). Use the project's own style_mode. Match cast and set IDs to the script.

- For featured faces record [face_identity](face-identity.md) and reference provenance. Omit it for faceless roles.
- Record proportions in head units and authored coordinates. Keep a neutral pose and profile view. Specify the ink width, rim, palette, silhouette and signature wardrobe. Check limbs and hands at both rest and maximum reach.
- List available expressions, speaking mouth shapes and supported poses by their actual asset keys. Associate held props with persistent grip sockets and hand-local offsets. Check contact when changing skin or facing.
- For recurring sets record the ground plane, wall positions, landmark coordinates, material colors and key light. Keep an establishing reference at the same camera angle for later comparisons.
- Before each new scene compare its opening pose, outfit, prop ownership and landmark positions with the previous ending. Document intentional changes with a shot ID and the point at which they revert. Preserve unrelated assets during edits.

Use the [object identity checks](objects.md) and [camera guide](camera.md) to verify the actual Comp after assembly.
