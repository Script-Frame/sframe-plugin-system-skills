# SFrame user agent skills

This directory contains **system skills** maintained by SFrame: [comp](plugins/sframe-comp/SKILL.md), [sframe-filmmaking](plugins/sframe-filmmaking/SKILL.md), [sframe-film](plugins/sframe-film/SKILL.md), [sframe-character](plugins/sframe-character/SKILL.md), [sframe-edit](plugins/sframe-edit/SKILL.md), [sframe-cli](plugins/sframe-cli/SKILL.md), [sframe-media](plugins/sframe-media/SKILL.md), [sframe-dubbing](plugins/sframe-dubbing/SKILL.md), and [sframe-sound](plugins/sframe-sound/SKILL.md). Third-party skills are installed separately as `skills_pack` plugins. Run `sframe skills list --json` from any directory to see both sources.

Keep the `plugins/` directory structure when sharing these skills so they can load their workflows and references.

Open **Settings → Plugins → SFrame System Skills** and click **Download**. This source is built in. Once downloaded, its skills are always enabled. Plugin skills never replace system skills or change the project's system skill pin. Install and enable third-party packs in **Settings → Plugins**, then choose individual skills in **Settings → Skills**. Pack releases can change without rebuilding the app.

## Creative deliverables in SFrame

When a user asks an SFrame skill to create or rebuild a finished film, scene, animation, or visual sequence for a project, deliver an editable **Comp Clip**. A complete film can use one Comp with internal shots, assets, and timed media. Use separate Comp Clips when the user needs their own Timeline placements. Storyboards, character sheets, footage, and audio can support the Comp. See the [Comp deliverable contract](plugins/sframe-comp/references/comp-clips.md#comp-deliverables-from-creative-skills).

## Install in Codex

The `sframe@sframe` plugin loads the user-facing skills directly from this directory.

```sh
codex plugin marketplace add Script-Frame/sframe-plugin-system-skills
codex plugin add sframe@sframe
```

For local development, run the following commands from the root of the **System Skills** checkout. If you are in the app repository, change to `plugins/sframe-plugin-system-skills/` first.

```sh
codex plugin marketplace add .
codex plugin add sframe@sframe
```

Start a new Codex session and ask it to use `sframe:comp` for Comp authoring or `sframe:sframe-edit` for an open SFrame project. The `comp` skill lives in `plugins/sframe-comp/` and can be located in a project's pinned system pack with `sframe skills path comp --json`. Third-party skills use their own plugin installation.

For live edits, open the project in SFrame Desktop. In **Settings → MCP**, start the server, add an external client under **Connections**, copy its JSON configuration into your MCP client, and grant **Edit** access to the open project. **Read only** is enough for inspection. CLI workflows use the SFrame CLI and its render worker.

Export from an open project with **Export** in SFrame Desktop or from a saved project with `sframe render`. Use `sframe snapshot` to capture selected frames for review. [CLI workflow](plugins/sframe-cli/SKILL.md)

The [marketplace](.agents/plugins/marketplace.json) points to the System Skills repository root. The [Codex manifest](.codex-plugin/plugin.json) sets the listing and the skill directory. Update workflows and their references here so installed copies use the same source.

| Skill | Workflow |
| --- | --- |
| [sframe-edit](plugins/sframe-edit/SKILL.md) | Inspect project scenes and Library assets, edit Timeline clips through MCP, and verify the result. |
| [comp](plugins/sframe-comp/SKILL.md) | Create and verify seekable HTML/CSS/JS Comp Clips. Includes [footage editing and rough cuts](plugins/sframe-comp/references/footage-editing.md), the visual and subtitle template catalogs, Papercraft and vendor libraries. |
| [sframe-filmmaking](plugins/sframe-filmmaking/SKILL.md) | Review the opening, scene transitions, spoken language, ending and audience retention. Get screenplay approval before production. Break down scripts, build reusable worlds and casts, validate production records, stage animatics and deliver reviewed films across styles. |
| [sframe-character](plugins/sframe-character/SKILL.md) | Build an editable actor from an image or brief, animate the rig, and share or reuse character packs. |
| [sframe-film](plugins/sframe-film/SKILL.md) | Build Film SDK characters, compatible skin libraries, behavior, shots and selectable objects. |
| [sframe-media](plugins/sframe-media/SKILL.md) | Prepare and place local footage, images, fonts, and audio. |
| [sframe-dubbing](plugins/sframe-dubbing/SKILL.md) | Cast multiple characters, time each voice take, and direct facial performance against the selected audio. |
| [sframe-sound](plugins/sframe-sound/SKILL.md) | Search and import recorded effects via [CLI or MCP](plugins/sframe-sound/references/recorded-effects.md). Design and render procedural sound effects, ambience, and simple music with `sframe sound`. Includes a sound table and rain/footstep recipes. |
| [sframe-cli](plugins/sframe-cli/SKILL.md) | Validate timing, inspect snapshots, render, and check worker output. |

For an Editor Comp, follow the [Comp authoring contract](plugins/sframe-comp/references/comp-clips.md) and [clip placement standard](plugins/sframe-edit/references/timeline-tracks-clips.md#timeline-projects). To author from an existing style, look up its ID and guide in the [Comp template catalog](plugins/sframe-comp/references/comp-templates.md). For standalone HTML, see the [composition example](plugins/sframe-cli/references/standalone-html.md#standalone-html-example).
