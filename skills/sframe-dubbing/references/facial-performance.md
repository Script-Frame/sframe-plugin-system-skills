# Face, voice, and story timing

Facial performance is an authored part of a character scene. The saved voice profile establishes vocal identity; it does not set facial expression, mouth shapes, gaze, or emotion. A speech job currently supplies a WAV and duration, not phoneme timestamps or a facial rig. Treat any mouth or emotion timing as authored and checked against the selected take.

## Choose the available visual control

| Visual source | What to do |
| --- | --- |
| Animated Comp character with controllable face | Animate eyes, brows, mouth, gaze, and head from the cue sheet's facial beats. Use the selected WAV as the timing reference. |
| Animated character with only a few mouth shapes | Use clear closed, open, and broad/narrow shapes around heard syllables and pauses. Prefer believable timing and expressions over a false claim of phoneme-accurate lips. |
| Recorded footage with a visible mouth | Review whether the chosen take fits the original mouth motion. Adjust the speech edit or shot only through controls the project actually has; do not imply SFrame automatically changes the filmed face. |
| Character off screen, masked, or stylized without a face | Direct the vocal performance and reaction through timing, pose, cut, or camera. Do not invent facial motion that cannot be seen. |

## Align a selected take

1. Listen to the WAV with the picture. Mark the actual onset, pauses, emphasized words, breath or interruption, and final audible syllable in **scene ticks**. Record these as `audio_anchor` values in the facial beat table. A sentence-level transcript is useful for text, but is not phoneme alignment.
2. Plan an expression **before** the first word when the character anticipates speaking. Place the main expression change where the meaning turns, not at a fixed interval. Map gaze to the person or object addressed. Give visible listeners their own attention and reaction beats.
3. Animate mouth motion only while speech or a purposeful breath is audible. Close or settle it during silence. Where the rig has suitable shapes and the audio can be inspected closely, mark stronger syllables or mouth changes manually. An audio envelope can guide jaw openness; it cannot identify which consonant or emotion was spoken. Do not generate random mouth opening and call it lip sync.
4. In an animated Comp, keep audio cues and facial beats in the same Comp-local timebase. Convert from scene ticks when the Comp starts later on the Timeline or has a source in-point. Compute the complete face pose in `renderFrame({ timeTicks })` from cue data for that tick. Do not depend on wall-clock timers, a previous frame, or an audio playback callback, because direct seek and export may request frames out of order.
5. If the selected take changes, remeasure its anchors and update the facial beats and captions. A new WAV can have a different pause structure even when its text is identical.

## Review frames and motion

Inspect a frame just before speech, at onset, at each important word or emotion change, during a pause, at the final syllable, and after the character stops. Watch the interval at normal speed with sound as well. Seek to the same tick from different positions and compare the face; render the relevant section through the worker when the Comp is intended for export. The expression, mouth state, and audio must agree at the cut and at the last visible frame.

If the source has no editable facial controls or the result cannot be verified, report that limit. A voice track alone does not meet a request for close facial performance.
