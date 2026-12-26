---
name: sframe-filmmaking
description: Plan and produce an editable SFrame film from an idea or script. Use for rewriting weak openings, narrative hooks, audience retention, multi-shot storytelling, script breakdown, building reusable characters, props and environments, casting, storyboards, animatics, timed dialogue, continuity, staging, sound and final review. Supports silent films and any compatible visual style.
---

# Produce an SFrame film

Coordinate the production once. Use the specialist guides below for their individual tasks. Work in the user's language. Start at the first unfinished step. Respect requests for script only, character approval, storyboards or a single revision. For every narrative, including historical explainers, apply the [opening, continuity and ending review](references/story-coherence.md). Draft a continuous story before splitting it into shots. Revise unclear openings, disconnected scenes and missing resolutions before requesting approval. For narrative production follow [story development](references/story-development.md), [screenplay](references/screenplay.md) and [audience retention](references/audience-retention.md). **Stop after presenting the screenplay for [explicit approval](references/script-review.md).** Verify the approved revision before building assets, generating audio, initializing a Comp or editing the Timeline. After approval continue through the requested deliverable.

Read the [Comp contract](../sframe-comp/SKILL.md) before authoring. For a live project start with [Editor operations](../sframe-edit/SKILL.md). Inspect the project, existing Comp, media, frame rate and target scene before changing anything.

**A film template is a reference only. Rebuild the film from the approved screenplay in a fresh Comp without --template, or rebuild stock content in place on revisions.** For animated Film Comps always use [SFrame Film SDK](../sframe-film/references/architecture.md#adapt-a-template-for-film), including when a template or external rendering library is selected. Verify integration on a representative shot before scaling production to the entire script.

**Voice sets the cut.** Treat the requested runtime as a planning estimate unless the user specifies an exact length or upper limit. After approval, measure the selected takes before committing to shot lengths. Use [the measured end](references/long-form.md#measure-before-locking-the-cut) including intentional pauses and overlaps for the finished Comp. Recalculate after every retake.

**Every video requires an [introduction](references/opening-hook.md#introduce-the-video) before the main content.** Apply this to all formats, including shorts, silent films, explainers, lists and revisions. For long videos plan a dedicated opening sequence and review the first 30 seconds separately. A hook alone cannot pass. For narrated stories follow the [narrator lead-in](references/opening-hook.md#before-the-first-character-speaks). Establish the world and stakes in the narrator's own words before any character speaks. Stop and rewrite if the introduction fails the first-listen test. Apply this even when a style guide recommends a cold open. Preserve approved material pending revision approval.

For a new narrative opening or a weak hook, use [opening alternatives and tests](references/opening-hook.md) during screenplay review. Compare ways into the same story and include the recommended opening in the revision being approved. For hook advice alone, return only the diagnosis and proposed beats. Leave the approved film intact.

## Mandatory motion review for films

**Reject slideshows.** This applies to every animated film, including countdowns, explainers, documentaries, short videos and template adaptations. Read [motion direction and acceptance tests](references/motion-direction.md) during shot planning and again before delivery. A passing package check alone cannot approve motion. If the film fails this review, revise the affected sequence and replay it before marking it verified.

## Finished films and long-form work

For a complete video, including a long narrated Comp, follow [long-form production and audio continuity](references/long-form.md) from planning through delivery. A request for a finished film includes finishing every shot after rehearsal. Preserve the screenplay approval step above. After approval keep working through final review unless blocked or the user requested a checkpoint. Run the delivery check before reporting completion.

For every voiced film or mix revision, follow the [film sound plan](../sframe-sound/references/film-mix.md). Spot Voice, Ambience, Foley, SFX and Music per scene before assembly. Recheck audible contacts after retiming.

## Production checklist

For a multi-shot film maintain a [production record](references/production-state.md) outside the Comp. Use the [production sheet](assets/production.md) for review notes. For a single scoped request use just the relevant steps. Keep approved assets and decisions across revisions.

| Step | Work | Ready when |
| --- | --- | --- |
| 01 | Brief | Confirm intent, audience, language, duration, aspect, delivery and requested review points. |
| 02 | [Screenplay and approval](references/script-review.md) | Give each scene an objective, obstacle, change and visible outcome. Identify lines and silent beats. |
| 03 | [Style](references/style-selection.md) | Record a representative frame, material, palette, proportions and motion rules. |
| 04 | [Script breakdown](references/script-breakdown.md) | Use [script and casting](references/script-casting.md). Map each scene to required assets, actions, interactions and cues. |
| 05 | [World and continuity](references/world-building.md) | Establish geography, scale, time, light and the [cast and set bible](../sframe-film/references/character-bible.md). |
| 06 | [Characters](references/character-design.md) | Review [individual faces](../sframe-film/references/face-identity.md) against references and side by side. Test rig, appearance and performance independently. |
| 07 | [Props](references/prop-design.md) | Check attach points, scale, ownership and states. |
| 08 | [Sets](references/environment-design.md) | Stage the cast with dressing, weather and light. Check the [asset library](references/asset-library.md) and run the production checker with `--breakdown` before shot assembly. Stop for design approval if requested. |
| 09 | Casting | Map each speaker to a tested profile via [dubbing](../sframe-dubbing/SKILL.md). Distinguish offscreen voices. |
| 10 | Cue timing | [Measure takes and pauses](references/long-form.md#measure-before-locking-the-cut) with --timing. Treat duration as an estimate unless constrained. Lock the cut to the selected performance. Use [media](../sframe-media/SKILL.md) for supplied recordings. Time silent action from visible beats. |
| 11 | [Storyboard](references/shots.md) | Assign shots, framing, cue IDs and timed cuts to scene beats. Run the full production checker before rehearsal. |
| 12 | [Animatic](references/animatic.md) | Play the complete rough sequence in the editable Comp with provisional poses and measured audio. |
| 13 | Rhythm review | Check readability, reaction time and pauses. Revise before detailed motion. |
| 14 | Boundary poses | Inspect first and last visible frames of every shot, including both sides of each cut. |
| 15 | Acting | Animate anticipation, balance, contact, response and settling via [Film](../sframe-film/SKILL.md). |
| 16 | Facial acting | Align eyes, brows, mouth, speaker emphasis and listener reactions with actual takes. Distinguish approximate mouth motion from phoneme alignment. |
| 17 | [Camera and light](references/shots.md#cinematography) | Check framing, axis, depth, shadows and lighting changes at output size. |
| 18 | Effects | Attach effects to sources and test occlusion, onset and decay on direct seek. |
| 19 | Mix | For location beds and precise actions use [recorded effects](../sframe-sound/references/recorded-effects.md). Plan the cues during breakdown and mix against measured dialogue. For requested procedural effects see [sound](../sframe-sound/SKILL.md). Listen for clipping, masking and duplicated cues. |
| 20 | [Continuity](references/continuity.md) | Compare identities, contacts, set state and motion across cuts. |
| 21 | [Final assembly](references/scene-assembly.md) | Replace placeholders, retain editable assets and bind each cue once. |
| 22 | [Quality control](references/shots.md#quality-control) | Run the [delivery check](references/long-form.md#delivery-check) after [review checks](references/shots.md#review), inspect real frames, listen and retest changes. |
| 23 | Delivery | Return source, timing, style and verification evidence. For requested placement use Editor MCP or [CLI](../sframe-cli/SKILL.md) and confirm scene and range. Export only on request. |

Initialize a new Comp once when actual staging begins. The Film helper already calls Comp init. Reuse the existing package on revisions. Preserve approved choices across shots. If a take changes, remeasure it and review dependent timing, acting, captions, mix and cuts. If only artwork changes, preserve the performance and verify fit and object selection again.
