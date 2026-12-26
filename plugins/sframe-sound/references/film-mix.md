# Plan and review sound against the cut

Use one cue sheet outside the Comp. Keep the approved performance, measured clock, placement and existing sound sources on mix-only revisions. Save the previous mix and fingerprint before replacing them. Read [recorded effects](recorded-effects.md) for the CLI and MCP workflow.

## Spot each scene before mixing

For each scene record its location, sound perspective, emotional change, audible actions, intentional quiet, incoming and outgoing sound. Assign each layer cues or a reason for leaving it silent. Several layers can share one delivered audio file. Retain the independently adjustable sources, offsets and gains in the working project.

| Layer | Decision | Check |
| --- | --- | --- |
| Voice | Lock dialogue and narration first. Keep the principal line centered. For a crowd, align distinct approved readings of the same words and spread supporting voices lightly. | Verify words, first consonant, breathing, lip timing and clarity in mono. Avoid doubling the principal take. |
| Ambience | Choose a recording appropriate to the place and period. Carry it across reverse angles. Overlap different sections at a location change. | Listen for repeated signatures, sudden drops and rapid changes in volume under each phrase. |
| Foley | Mark visible contacts such as steps, a bowl settling, a paper turn or grains landing. Place the audible transient at contact, trimming leading silence. | Check against the actual frame. A cue attached blindly to a line start can anticipate motion. Identify designed substitutes in the notes. |
| SFX | Reserve accents for changes the viewer should notice. Use distance, perspective and short tails to connect adjacent shots. | Remove effects competing with a reveal. Check that actions stop with the picture unless a bridge is intended. |
| Music | Use an authorized supplied track or an available approved music tool when requested. Mark intended entrance, release and silence. | If no usable source is available leave this layer silent and report it. |

For each cue store scene and shot or line ID, layer, action, source ID, provenance and rights, file hash, source offset, timeline start and end, gain, pan, fades and any processing. Use project-relative paths for packaged media. Keep external recordings out of distributable source bundles when redistribution is restricted. Document how to recover each asset.

## Mix and verify

1. Use the approved voice as the level reference. Set each effect by ear against the actual dialogue. Ease attenuation under speech. Preserve quiet beats. Keep pan subtle, check stereo and mono, and avoid artificial width from phase inversion.
2. Render once at the exact sample count of the locked cut. Avoid duplicate playback on the Timeline and within the Comp. Measure peaks per channel, detect clipping, check cue bounds, and compare the waveform duration with the package and placements. Distinguish sample peak from true peak.
3. Audition the opening through the first exchange, every location change, the loudest action, the quietest line and the final tail. Check frame contact, seek and resume. Listen through the whole mix before marking delivery verified. Record actual intervals heard separately from automated checks.
4. Recompute the fingerprint, validate the Comp, and check the updated project. Leave unverified steps pending. Report unavailable sources, substitutions, playback limits and the rollback path.
