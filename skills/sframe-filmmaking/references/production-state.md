# Resume a film across sessions

For multi-shot work keep `production/<film-id>/production.json` under the project, outside the Comp. Start from the [example](../assets/example-production.json). This is a working record for the agent. SFrame does not automatically read or update it. Write it after each completed stage and reload it before resuming. Keep existing project files intact. The [production sheet](../assets/production.md) is a human review aid.

| Field | Meaning |
| --- | --- |
| film_id, duration_ticks | Stable film ID and current assembled duration at 120000 ticks per second. Update after measuring the performance |
| target_duration_ticks, duration_mode | Preserve the original brief and [timing policy](long-form.md#measure-before-locking-the-cut) |
| script | Revision, status and matching [approval evidence](script-review.md). Never reuse the fictional example approval. |
| progress[] | One current row per started checklist step. Record step number, status and note with evidence, affected shots, next action or reason for skipping. Missing steps are pending. |
| assets[] | Unique id, kind and design. Record the actual package-relative path once authored. Include audible offscreen cues. |
| scenes[] | Ordered id, beat, set_id pointing to an environment and requires listing all other asset IDs used across the scene |
| scenes[].shots[] | Unique id, action, active assets and contiguous Comp-local [start_tick, end_tick) intervals. The set is inherited. |
| entry, exit | Maps of tracked active asset IDs to stable state labels at shot boundaries. Use empty objects when nothing is tracked. For a deliberate discontinuity give the incoming shot a cut_reason and review all changed states. |

Use pending, active, verified, blocked or skipped. Mark verified only after checking the actual deliverable. When partially complete keep the stage active and name the remaining shots. Reopen dependent steps when changing an asset or cue. Keep IDs aligned with the screenplay, bible and shot list. If the script changes, repeat the breakdown before adding shots.

## Check the record

Resolve `sframe skills path sframe-filmmaking --json` from the project. Set SKILL_DIR to the folder containing the returned SKILL.md and PLAN to the production.json path. Run the [checker](../scripts/check-production.mjs) with Node.

```sh
node "$SKILL_DIR/scripts/check-production.mjs" "$PLAN" --review
# Stop for the user's decision. Only after recording approval run the following.
node "$SKILL_DIR/scripts/check-production.mjs" "$PLAN" --approved
node "$SKILL_DIR/scripts/check-production.mjs" "$PLAN" --breakdown
node "$SKILL_DIR/scripts/check-production.mjs" "$PLAN"
```

Review reads screenplay.md and retention-analysis.md beside the plan. Approval checks the reviewed screenplay. Breakdown checks the inventory before shots exist. Run the final command after storyboarding and each timing change. It checks declared references, coverage, consecutive tracked states and duration. Correct the reported problem and repeat. It cannot infer omissions from prose, inspect actual artwork, verify separate documents or judge acting. Compare against the script and rendered frames independently.

For a finished film add the [delivery fields and run --delivery](long-form.md#delivery-check). A valid storyboard can still have unfinished shots or disconnected sound.
