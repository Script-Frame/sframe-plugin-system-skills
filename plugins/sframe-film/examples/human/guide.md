# Same movement, two costumes

From the project root, with FILM_SDK set to the extracted SDK directory, create a single diagnostic study.

```sh
bun "$FILM_SDK/examples/init-film.ts" lantern "Lantern keeper" --rig human
```

Inspect characters/human/rig.js and behavior.js. The study uses HumanFaceRig, HandRig and FootRig. Preserve the modules, actor ID and proportions. The example sunset.html is a partial patch. Try the outfit, then change one eye independently. Test a blink while the new outfit is active.

For two actors sharing a wardrobe, use the packaged examples/film-duel as the reference for [full sets](../../references/skin.md). Its profile modules require different artwork from this front-facing study. Give each actor a distinct spawn ID and default skin. Pass the same library to both, then schedule separate actions. Verify that dressing the second actor leaves the first unchanged. Keep the study's diagnostic view out of the final film.
