# SFrame user agent skills

This directory contains **system skills** maintained by SFrame: [comp](sframe-comp/SKILL.md), [sframe-filmmaking](sframe-filmmaking/SKILL.md), [sframe-film](sframe-film/SKILL.md), [sframe-character](sframe-character/SKILL.md), [sframe-edit](sframe-edit/SKILL.md), [sframe-cli](sframe-cli/SKILL.md), [sframe-media](sframe-media/SKILL.md), [sframe-dubbing](sframe-dubbing/SKILL.md), and [sframe-sound](sframe-sound/SKILL.md). Third-party skills are installed separately as `skills_pack` plugins. Run `sframe skills list --json` from any directory to see both sources.

Keep the `skills/` directory structure when sharing these skills so they can load their workflows and references.

Open **Settings → Plugins → SFrame System Skills** and click **Download**. This source is built in. Once downloaded, its skills are always enabled. Plugin skills never replace system skills or change the project's system skill pin. Install and enable third-party packs in **Settings → Plugins**, then choose individual skills in **Settings → Skills**. Pack releases can change without rebuilding the app.

## Creative deliverables in SFrame

When a user asks an SFrame skill to create or rebuild a finished film, scene, animation, or visual sequence for a project, deliver an editable **Comp Clip**. A complete film can use one Comp with internal shots, assets, and timed media. Use separate Comp Clips when the user needs their own Timeline placements. Storyboards, character sheets, footage, and audio can support the Comp. See the [Comp deliverable contract](sframe-comp/references/comp-clips.md#comp-deliverables-from-creative-skills).

## Install in Codex

The `sframe@sframe` plugin loads the user-facing skills directly from this directory.

```sh
codex plugin marketplace add 2noScript/sframe-plugin-system-skills
codex plugin add sframe@sframe
```

Start a new Codex session and ask it to use `sframe:comp` for Comp authoring or `sframe:sframe-edit` for an open SFrame project. The `comp` skill lives in `skills/sframe-comp/` and can be located in a project's pinned system pack with `sframe skills path comp --json`. Third-party skills use their own plugin installation.

For live edits, open the project in SFrame Desktop. In **Settings → MCP**, start the server, add an external client under **Connections**, copy its JSON configuration into your MCP client, and grant **Edit** access to the open project. **Read only** is enough for inspection. CLI workflows use the SFrame CLI and its render worker. 

Export from an open project with **Export** in SFrame Desktop or from a saved project with `sframe render`. Use `sframe snapshot` to capture selected frames for review. [CLI workflow](sframe-cli/SKILL.md)

The [marketplace](../.agents/plugins/marketplace.json) points to the repository root. The [Codex manifest](../.codex-plugin/plugin.json) sets the listing and the skill directory. Update workflows and their references here so installed copies use the same source.

| Skill | Workflow |
| --- | --- |
| [sframe-edit](sframe-edit/SKILL.md) | Inspect project scenes and Library assets, edit Timeline clips through MCP, and verify the result. |
| [comp](sframe-comp/SKILL.md) | Create and verify seekable HTML/CSS/JS Comp Clips. Includes [footage editing and rough cuts](sframe-comp/references/footage-editing.md), the visual and subtitle template catalogs, Papercraft and vendor libraries. |
| [sframe-filmmaking](sframe-filmmaking/SKILL.md) | Review the opening, scene transitions, spoken language, ending and audience retention. Get screenplay approval before production. Break down scripts, build reusable worlds and casts, validate production records, stage animatics and deliver reviewed films across styles. |
| [sframe-character](sframe-character/SKILL.md) | Build an editable actor from an image or brief, animate the rig, and share or reuse character packs. |
| [sframe-film](sframe-film/SKILL.md) | Build Film SDK characters, compatible skin libraries, behavior, shots and selectable objects. |
| [sframe-media](sframe-media/SKILL.md) | Prepare and place local footage, images, fonts, and audio. |
| [sframe-dubbing](sframe-dubbing/SKILL.md) | Cast multiple characters, time each voice take, and direct facial performance against the selected audio. |
| [sframe-sound](sframe-sound/SKILL.md) | Search and import recorded effects via [CLI or MCP](sframe-sound/references/recorded-effects.md). Design and render procedural sound effects, ambience, and simple music with `sframe sound`. Includes a sound table and rain/footstep recipes. |
| [sframe-cli](sframe-cli/SKILL.md) | Validate timing, inspect snapshots, render, and check worker output. |

For an Editor Comp, follow the [Comp authoring contract](sframe-comp/references/comp-clips.md) and [clip placement standard](sframe-edit/references/timeline-tracks-clips.md#timeline-projects). To author from an existing style, look up its ID and guide in the [Comp template catalog](sframe-comp/references/comp-templates.md). For standalone HTML, see the [composition example](sframe-cli/references/standalone-html.md#standalone-html-example).
