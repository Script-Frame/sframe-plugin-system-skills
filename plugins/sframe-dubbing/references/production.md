# Produce and verify dubbed dialogue

## Editor MCP route

1. Follow [Editor MCP attachment](../../sframe-edit/references/editor-mcp.md#attach-to-the-open-project). Confirm the intended project, scene, Edit permission, session, and revision. Read `speech.providers` and `speech.voice_profiles` from capabilities before casting.
2. For each cue, call `sframe_audio_synthesize_speech` with the exact `voice_profile_id`, spoken `text`, supported `language`, current `session_id` and `expected_revision`, and a fresh `operation_id`. Keep the returned `job_id`. The current tool accepts 1–500 characters per request; divide longer dialogue at a meaningful speech break.
3. Poll `sframe_audio_speech_status` with `session_id` and `job_id`. A completed job yields a Library `source` and `duration_ticks`. If a start response was lost, retry the *same* operation ID and payload. Handle `SPEECH_BUSY` by waiting for a voice slot. A failed job stays failed until corrected; do not mark its cue generated.
4. Re-read the scene before placement. Insert the completed Library source at `start_ticks` with `sframe_timeline_apply_edit` and `insert_assets`, or batch independent edits when one Undo step is intended. Use the returned placement ID and actual duration. Read the scene again after each committed group; another edit may have changed the revision or track layout. See [insert from Library](../../sframe-edit/references/editor-mcp.md#insert-from-library).

Creating a reusable voice is a separate operation: use `sframe_voice_profile_create` with an authorized Library Audio reference, then poll `sframe_voice_profile_status`. Confirm the resulting ID before assigning it to a character. Generation does not automatically add a Timeline clip.

## CLI route

From a saved project, list profiles with `sframe audio profiles list --json`. For each selected line, use `sframe audio synthesize --profile-id <id> --text <spoken-words> --language <supported-code> --output <new.wav> --json`. Use distinct output paths for alternate takes. Import a selected WAV with `sframe library import <project> <new.wav> --json` when the user wants it in the project. Read the returned source, then plan and apply its placement through `sframe timeline plan-insert` and `sframe timeline apply` as described in the [CLI skill](../../sframe-cli/SKILL.md). Re-read the scene after applying edits.

CLI speech and Editor MCP speech use the same installed models and saved profiles. CLI synthesis returns a file; Editor MCP synthesis returns a job and later a Library source. Keep those two result shapes separate. If a profile or model is missing, report the exact missing prerequisite instead of silently switching speaker or provider.

## Comp route

For a Comp whose audio should move and trim with the visual clip, put the selected local WAVs in the package and declare a unique audio cue for each turn, for example `<audio id="dialogue-lead-001" src="./audio/lead-001.wav" data-start="1.250" data-duration="1.750"></audio>`. `data-start` and `data-duration` are seconds with millisecond precision; derive them from the cue sheet ticks and the measured WAV. Do not drive audio with `autoplay`, `loop`, or JavaScript `play()`. Use separate Timeline Audio placements when the dialogue must remain independently editable. See [Comp media rules](../../sframe-comp/references/comp-clips.md#place-media).

## Acceptance checks

- Listen to at least one complete turn from every character and all transitions between speakers. Confirm that the selected take matches the cast, language, and spoken text.
- Inspect the beginning and end of each line, especially plosives and final syllables. Check for unexpected silence, clipped words, duplicate starts, and accidental overlap. Keep an intentional interruption audible and intelligible.
- Scrub or seek to dialogue starts, scene cuts, and the final spoken word. Compare the audible position with mouth motion, on-screen actions, and captions when present. Captions should be timed from the selected audio, not merely copied from planned intervals.
- For visible animated faces, check the [facial performance beats](facial-performance.md) at anticipation, onset, emphasized words, pauses, listener reactions, and release. Confirm direct seek shows the same expression as normal playback. For recorded footage, report any mouth mismatch that cannot be corrected with available edits.
- Listen to the loudest dialogue plus music/effects combination and a quiet exchange. Adjust available clip gain and fades so voices remain clear and no part clips. Do not claim compliance with a loudness target unless it was measured.
- If an export was requested, listen to a short exported section containing more than one speaker and to the final line. A correct Preview alone does not prove the encoded mix is correct.
- Report the cue sheet location, speaker/profile mapping, selected WAVs or Library sources, confirmed placements or Comp cues, and any unchecked limitation. Do not describe a pending TTS job as completed work.
