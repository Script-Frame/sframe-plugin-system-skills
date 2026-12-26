# Cast and cue sheet

Keep this as an authoring artifact alongside the project, not as a SFrame manifest schema. The project manifest and placed clips remain the source of truth after each edit.

## Cast

| Field | Meaning |
| --- | --- |
| `speaker_id` | Stable character identifier across scenes and takes. |
| Character and role | Name shown to the editor, such as narrator, lead, or crowd voice. |
| `voice_profile_id` | Exact saved profile ID from `sframe audio profiles list --json` or Editor capabilities. |
| Provider and language | Values reported for that profile and supported by its provider. |
| Voice direction | Brief, distinguishing traits such as low register, calm pace, or clipped delivery. This is a casting and review note, not a TTS API field. |
| Reference | User-provided or otherwise authorized reference audio when creating a new profile. |

Assign different profiles to distinct characters unless the brief intentionally calls for the same voice. Do not infer identity from a profile's display name alone. Keep the mapping unchanged through the film unless a recast is an explicit edit.

## One row per spoken turn

| Field | Meaning |
| --- | --- |
| `cue_id` | Unique ID for the line and its takes. |
| `scene_id`, `speaker_id` | Exact scene and cast entry. |
| `text` | Only words to synthesize. Keep speaker labels and directions separate. |
| `direction`, `pronunciation` | Intended delivery and words needing a consistent reading. |
| `start_ticks`, `latest_end_ticks` | Planned interval in scene ticks. The end is exclusive. |
| `overlap_with` | Other `cue_id` when simultaneous speech is intentional; otherwise empty. |
| `take`, `source`, `actual_duration_ticks` | Selected take, produced WAV or Library source, and measured duration. Empty until generation succeeds. |
| `placement_id`, `status` | ID returned by a confirmed Timeline edit and state such as drafted, generated, placed, or reviewed. |

At 120,000 ticks per second, 1.25 seconds is 150,000 ticks. For a cue starting at 150,000 ticks with a measured duration of 210,000 ticks, the audible end is 360,000 ticks. Compare that end with the next cue and the visual cut; do not round through displayed seconds before editing.

Write a turn for each change of speaker, including short replies and interruptions. A multi-sentence monologue can remain one cue if it has one continuous delivery and one timing slot; split it where the actor, pause, visual beat, or revision boundary changes. When a line is revised, retain the `cue_id` and record a new take rather than overwriting a selected WAV.

## Facial beats

For a visible character, add a small performance table linked to the cue sheet. Use the **selected** take to establish its timing.

| Field | Meaning |
| --- | --- |
| `beat_id`, `character_id`, `cue_id` | Stable beat ID, affected character, and related dialogue cue. A listener reaction uses the other speaker's cue ID. |
| `start_ticks`, `end_ticks` | Scene interval for the visible change, including silent anticipation or reaction. |
| `intent` | What the character feels or decides at this moment, not merely an emotion label. |
| `gaze`, `brows`, `eyes`, `mouth`, `head` | Observable pose or motion that the chosen character design can actually show. |
| `audio_anchor` | A heard onset, emphasized word, pause, breath, interruption, or final syllable in the selected take. |
| `review` | Frame and listening result after implementation. |

Use an arc over the turn: anticipation before speech, expression change on the meaningful word, a held or changing look through the pause, then release or response. Give the listener a reaction when the story calls for one. Avoid mechanically changing every facial part on every syllable. See [facial performance](facial-performance.md) for animation and footage limits.

## Planning checks

- Every spoken turn has exactly one speaker and a profile that supports its language.
- Every cue fits within its scene unless the project intentionally carries it across a cut.
- A planned overlap names the other cue; an unnamed collision is a timing defect.
- A caption or visible mouth cue follows the **selected audio take**, not only the initial script timing.
- Every visible speaking character has facial beats for the important words and pauses; listeners have reactions where the shot shows them.
- The cue sheet does not grant permission to import, place, or export assets. Follow the user's requested output.
