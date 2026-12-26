# Edit footage inside a Comp

Use this workflow to assemble supplied footage as editable video layers in one Comp. For independent Timeline placements use [the Editor workflow](../../sframe-edit/references/timeline-tracks-clips.md). For an end-to-end film first follow [filmmaking](../../sframe-filmmaking/SKILL.md), including approvals where applicable.

## Decide what to cut

1. Preserve requested order, in/out points, speech and source sound. When the user gives exact timings, apply them directly. When asked for a plan only, stop before editing.
2. For an automatic story edit, inspect the actual sources. Use the Library source returned by each authorized import. Capture representative frames across each source and inspect them visually. Sample more densely around motion, cuts and the intended start/end. Read available timed transcripts and check dialogue boundaries before choosing speech. Record source, in/out, visible action, audio choice and purpose of each selected shot. State any gaps in what you could inspect. Never infer content from filenames or a contrast score.
3. Match the shots to the requested beats and measured voice timing. Prefer a clear opening, continuity of action and a readable ending. Avoid repeated coverage. Use hard cuts by default. Keep overlapping sound intentional. Preserve existing authored layers unless the user requests removal.

Run from the project root. Substitute the real IDs and choose times within each source. Keep captures and edit plans outside the Comp package.

```sh
sframe library import project.json /path/to/take.mp4 --json
sframe snapshot project.json --source clips/video/take --at 0,1,2 --output review/take --json
sframe comp video reel --json
sframe comp video reel --source clips/video/take --source clips/video/detail --start-ms 0 --json
```

The third command reads saved cues. The fourth proposes new muted shots without saving. It allocates the remaining Comp time across inputs in order, caps each at its source length and samples contrast and exposure to choose offsets. It can leave unused time. It does not understand speech, action or the story. Review and adjust its choices against the footage. Existing layers remain in place and can overlap.

## Apply and verify

Save only the plan's `result` object to `review/edit.json`. Preserve the fingerprint. Use integer milliseconds. Include only changed or new shots. A complete example for a new layer follows.

```json
{
  "fingerprint": "<current fingerprint>",
  "shots": [
    {"id": null, "copy_from": null, "library_source": "clips/video/take",
     "start_ms": 0, "duration_ms": 1500, "media_start_ms": 500,
     "layout": "full", "fade_ms": 0, "has_audio": false, "looping": false}
  ],
  "remove_ids": []
}
```

- To edit an existing cue, use its ID and all desired timing and presentation fields. Omit the read-only `file`. Set `library_source` to null to keep its media. To copy, use a null ID, the original ID in `copy_from` and a null Library source. Copies get new IDs. Check any CSS and JS that depend on IDs.
- To split, shorten the original and add a copy starting at the cut. Advance the copy's source offset by elapsed time. For muted looping footage, the host wraps the offset at the source length. Only IDs in `remove_ids` are deleted.
- Use layout `null` for authored CSS or `full`, `left`, `right`, `inset` for host positioning. A positive `fade_ms` controls opacity at both ends and must fit twice in the shot. Audio is separate. Choose source audio or muted looping, never both. See [media cues](comp-clips.md#place-media).
- Desktop **Library → Clips → Edit Comp videos → Preview draft** renders an isolated draft. Saving through Desktop or CLI changes the shared source for all placements. Timeline undo cannot undo a package edit. On a stale fingerprint reread the source and reconcile the changes.

```sh
sframe comp video reel --file review/edit.json --json
sframe comp video reel --json
sframe validate-comp clips/comp/reel --json
sframe snapshot project.json --source clips/comp/reel --at 0,1.467,1.5 --output review/reel --json
```

Inspect frames immediately before and at cuts, throughout overlaps and near the end. Check framing, caption visibility, sync, source sound and unwanted gaps. Report the saved source and any unchecked items. Apply placement and export only within the authorized scope.
