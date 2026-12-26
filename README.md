# SFrame System Skills

Use SFrame manifest v2 (`manifest_version: 2`). Declare each item in `plugin.json` with `id`, `kind` and `entry`. Omit `preview` for all skills. The ZIP contains only `plugin.json`, `LICENSE` and `plugins/`.

[Browse the nine workflows and their references](SKILLS.md). This is the official SFrame system plugin. It ships independently of the editor and the optional filmmaking styles.

In SFrame open **Settings → Plugins → SFrame System Skills → Download**. The repository is already listed. Updates are installed explicitly. View the guides in **Settings → Skills** or use `sframe skills list --json` and `sframe skills path comp --json`.

For Codex use the [marketplace instructions](SKILLS.md#install-in-codex).

## Release

Change the version in plugin.json and the Codex manifest. Publish the corresponding GitHub tag with a single ZIP named `sframe.system-skills-<version>.zip` containing plugin.json, LICENSE and plugins/ at the root. Preserve all third-party notices.
