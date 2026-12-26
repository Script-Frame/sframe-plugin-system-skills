# Assemble shots from references

Initialize the Comp once using [Film architecture](../../sframe-film/references/architecture.md). Rehearse the scene with the registered set, actor instances and props. Bind effects to emitters. Resolve IDs explicitly. Report missing references with scene and shot IDs.

For every shot record its interval, camera, active assets, cues, action and outgoing pose. Instantiate shared artwork once per placement. Keep mutable pose, ownership and visibility per instance. Evaluate from source ticks, including when the first seek enters midway. Resolve the set and actor transforms, then attachments, effects, camera and draw order. Use the same evaluated transforms for hit testing.

For a transition keep outgoing and incoming layers alive only for the authored window. The shot intervals describe editorial ownership. Bind continuous speech or ambience once across that window. A film normally uses one editable Comp with internal shots. Make separate placements only when the requested editing workflow needs them.
