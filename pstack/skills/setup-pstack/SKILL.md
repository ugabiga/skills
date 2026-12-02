---
name: setup-pstack
description: Configure pstack T3 models and budget with flexible delegate roles. Use for /setup-pstack, model configuration, or pstack budget changes.
---

Read the integrated [personal execution policy](../poteto-mode/references/execution-policy.md) first. Its T3 model routing and delegation rules govern this file.

# Setup pstack

Configure role models with flexible delegate permissions. This personal version writes `$XDG_CONFIG_HOME/pstack/models.md`, or `~/.config/pstack/models.md` when XDG_CONFIG_HOME is unset. It does not write Cursor model slugs or require a separately installed TW skill.

## Detect and load

Call `orchestrator_capabilities` according to the execution policy. Confirm provider instances, model IDs, and supported options in the live catalog. Never invent IDs or reasoning options. No available candidate means a reported blocker, not a change of provider family.

Read the existing sheet if present. Preserve unrelated settings and valid explicit user choices. New configurations default to small coordinator budget with medium reasoning. Keep pstack entry guidance enabled. Do not ask for a budget already selected in the conversation or sheet. When the user requests a different budget, offer small, medium, large, or unlimited, mapped to medium, high, xhigh, or max coordinator reasoning, using the nearest supported value under the ordinary xhigh cap (Luna max fallback excepted) and disclosing adjustments.

## Select roles

Set `investigation`, `how explorer`, and `why investigators` to `coordinator`. This is in-thread ownership, not a child target; do not select or switch its model. For delegated roles, use `<providerInstanceId>/<modelId> <optionId>=<value>` entries. Split at the first slash. Validate each ID and option against the live catalog with `t3-sheet.mjs`.

Use Claude Opus 5-5 `effort=medium fastMode=false` for delegated general judgment, prose, architecture, review, and `ui design` roles. Additional investigation perspectives use that target only when explicitly requested by the user; ordinary investigation remains with the current coordinator. Always explicit `fastMode=false`; never a `-fast` slug or `fastMode=true`. Ordinary difficulty adjustment may raise or lower effort up to xhigh. Preserve existing role labels. Independent review means a separate task with the panel's configured perspectives. Confirm every target in the live catalog.

Review and design panels (`arena runners`, `arena cross-judge pool`, `architect runners`, `interrogate reviewers`) use the ordered heterogeneous pool Claude Opus 5-5 / GPT 6.1 Sol / Gemini 4 Neon at medium by default. Panel seats keep configured medium; ordinary adjustments up to xhigh. Reject Grok and any other requested identity.

Coding, test, and emulator entries (`feature, refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `swarm workers`) use OpenCode Muse Spark 1.3 `variant=xhigh` by default with ordinary adjustments up to xhigh; the explicit service-failure fallback is Codex Luna `reasoningEffort=max` (the only xhigh-cap exception). The `execution fallback` role owns that Luna max target.

Browser and computer entries use Codex Terra `reasoningEffort=medium` first; ordered fallbacks are Antigravity Hydrogen `thought_level=medium` then OpenCode DeepSeek V4.1 Flash `variant=high`. The `browser and computer` role owns the Terra target; `browser and computer fallbacks` owns the ordered Hydrogen-then-DeepSeek list. Never add Grok or an inherited-parent fallback.

Use explicit model targets so routing stays explicit. Actual task permissions decide whether a delegate edits, runs, or only reports; child kickoffs carry the `worker.md` common guidance and follow host restrictions.

## Write and report

Show the resolved role mapping and any unavailable requirements. Reuse choices already authorized by the user. Ask only for a genuinely missing preference. Do not replace valid settings with guessed models.

Write a temporary candidate and validate it with `node <plugin root>/skills/setup-pstack/scripts/t3-sheet.mjs <candidate> <catalog.json>`, using the actual live catalog. Keep the existing sheet unchanged when validation fails. Then write the model sheet with the chosen budget and role values. Preserve the session-entry guidance setting. Record that the integrated T3 routing overrides legacy role defaults. Report the actual path and any blocked roles. These choices apply when a new workflow reads the sheet.

If the user is setting up verification, check for an existing project harness or verify skill before offering the bundled verification or formal-verification skill.
