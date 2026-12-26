# Recorded effects and location ambience

Start from the requested sound and the actual cut. For silent work, preserve silence. For an existing film preserve its approved dialogue, measured timing and user edits. Use this flow for recorded sound effects only. Never search for music or identifiable speech with this tool.

## Pick a recording

1. Inspect available providers using `sframe sound providers --json` or `sframe_sound_providers`. Check each specific capability. A configured credential can still expire.
2. Check supplied assets and the configured local collection first. Local rights are `unverified`. Verify provenance with the project or user before reuse. Never label local files CC0 by default. For authorized non-commercial development only, use Freesound with `--license cc0`. CC0 describes the sound, not commercial API rights.
3. Search by event, material, distance and perspective. Use the exact ID from results. Audition the returned preview path or URL using an available player. Preview resolves a location and does not play audio. Avoid modern announcements in period films. Report a missing or unverified recording instead of substituting generated audio or another provider silently.
4. For the Comp, download the selected original, trim and mix it within the production workflow. Use relative media paths in the package. A preview URL or machine cache path is not a portable asset. Keep source ID, author, source URL, license, hash, chosen range and gain in production notes. Do not redistribute standalone recordings without rights.
5. For a requested Library source, use import directly. It retrieves the original and returns `clip.source`. Place on the Timeline only when requested. Never play the same cue inside the Comp and on a separate track.

| Screen event | Example query | Timing and mix |
| --- | --- | --- |
| Train on tracks | steam train carriage wheel clatter | Match wheel movement and stop the clatter when wheels stop, even if the ferry moves. |
| Ferry crossing | water lapping wooden hull | Crossfade from the station bed to water at departure. Keep it running across reaction shots. |
| Platform | station platform distant footsteps | Check era, language and distance. Keep voices indistinct. |
| Village or forest | rural dawn birds light wind | Establish the location before dialogue. Leave quiet space for reactions. |
| Animal action | cat short meow | Align onset to the mouth action. Avoid repeated identical calls. |
| Hand or prop | wicker basket creak | Put the transient on contact. Avoid unrelated movement in the tail. |
| Rain | rain on tile roof interior | Match surface and cover. Crossfade between interior and exterior. |

## CLI and MCP contract

Run in the intended project. If Editor MCP is unavailable use CLI. Never use CLI to bypass an access denial. MCP requires `session_id` for every call. Only supply listed arguments.

| CLI after `sframe sound` | MCP | Additional MCP fields | Access |
| --- | --- | --- | --- |
| `providers` | `sframe_sound_providers` | none | Read |
| `search "train" --provider local --limit 5` | `sframe_sound_search` | provider, query, optional limit (1–50), optional license | Read |
| `preview <id> --provider local` | `sframe_sound_preview` | provider, id (string) | Read |
| `download <id> --provider local` | `sframe_sound_download` | provider, id | Edit |
| `import . <id> --provider local` | `sframe_sound_import` | provider, id, expected_revision, operation_id (fresh UUID per edit, reuse for retry) | Edit |

Append `--json` to CLI commands. IDs are exact filenames for local and decimal strings for Freesound. Read `result.results` for search, `result.path` for local previews or downloads, and `result.url` for remote previews.

```sh
sframe sound providers --json
sframe sound search "steam train" --provider freesound --license cc0 --limit 5 --json
```

Downloads accept at most 100 MiB each. Freesound refreshes metadata and checks CC0 before reusing a cached original by ID and verifying its SHA-256. Local sources are reread on each request because their contents can change.

The host sets `SFRAME_SOUND_LIBRARY` to an absolute directory containing only approved audio files. Only direct regular files are discoverable. The dev host can set `SFRAME_FREESOUND_API_KEY` for search and preview or `SFRAME_FREESOUND_ACCESS_TOKEN` for OAuth2 access including originals. Never put credentials in tool inputs, chat, project files or logs. Recheck providers after changing the host environment. No login or refresh is performed by these tools.

## Review

Record each cue against the measured voice and visible action. Keep dialogue timing unchanged. Fade ambience at location changes, lower effects under speech, and check peaks on the sum. Listen to a quiet beat, loudest overlap, seek and final decay. Mark any unverified audio explicitly. After editing Comp media, run fingerprint and validate-comp, then check the resulting Live or Editor playback.
