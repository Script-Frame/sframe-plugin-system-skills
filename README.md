# SFrame System Skills

[Browse the nine workflows and their references](skills/README.md). This is the official SFrame system plugin. It ships independently of the editor and the optional filmmaking styles.

In SFrame open **Settings → Plugins → SFrame System Skills → Download**. The repository is already listed. Updates are installed explicitly. View the guides in **Settings → Skills** or use `sframe skills list --json` and `sframe skills path comp --json`.

For Codex use the [marketplace instructions](skills/README.md#install-in-codex).

## Release

Change the version in plugin.json and the Codex manifest. Publish the corresponding GitHub tag with a single ZIP named `sframe.system-skills-<version>.zip` containing plugin.json, LICENSE and skills/ at the root. Preserve all third-party notices.
