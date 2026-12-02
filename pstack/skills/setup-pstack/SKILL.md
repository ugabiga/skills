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

Set only `investigation` to `coordinator`, meaning the current main session and model with no child dispatch or model switch. Other roles including `how explorer`, `how explainer`, and `why investigators` keep their configured delegated targets. Use explicit Claude Opus 5-5 `effort=medium fastMode=false` targets for investigation/explanation roles. Use `<providerInstanceId>/<modelId> <optionId>=<value>` entries. Split at the first slash. Validate each ID and option against the live catalog with `t3-sheet.mjs`.

Use Claude Opus 5-5 `effort=medium fastMode=false` for delegated general judgment, prose, architecture, review, and `ui design` roles. Normal workflow investigation delegates use that target without a separate user request. Always explicit `fastMode=false`; never a `-fast` slug or `fastMode=true`. Ordinary difficulty adjustment may raise or lower effort up to xhigh. Preserve existing role labels. Independent review means a separate task with the panel's configured perspectives. Confirm every target in the live catalog.

Review and design panels (`arena runners`, `arena cross-judge pool`, `architect runners`, `interrogate reviewers`) use the ordered heterogeneous pool Claude Opus 5-5 / GPT 6.1 Sol / Gemini 4 Neon at medium by default. Panel seats keep configured medium; ordinary adjustments up to xhigh. Reject Grok and any other requested identity.

Coding and emulator entries (`feature, refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `swarm workers`) use Antigravity Neon `thought_level=medium`. The `execution fallback` role is an ordered list: Codex Luna `reasoningEffort=max`, then OpenCode Muse Spark 1.3 `variant=xhigh`. These execution levels are fixed; use fallbacks for service unavailability, not implementation failures.

The dedicated `verification` role uses OpenCode Muse Spark 1.3 `variant=xhigh` only. All test writing, test runs, and acceptance verification read this role instead of the implementation or swarm worker default. No fallback is configured for verification; report unavailability.

Browser and computer entries use Codex Terra `reasoningEffort=medium` first; ordered fallbacks are Antigravity Hydrogen `thought_level=medium` then OpenCode DeepSeek V4.1 Flash `variant=high`. The `browser and computer` role owns the Terra target; `browser and computer fallbacks` owns the ordered Hydrogen-then-DeepSeek list. Never add Grok or an inherited-parent fallback.

Use explicit model targets so routing stays explicit. Actual task permissions decide whether a delegate edits, runs, or only reports; child kickoffs carry the `worker.md` common guidance and follow host restrictions.

## Write and report

Show the resolved role mapping and any unavailable requirements. Reuse choices already authorized by the user. Ask only for a genuinely missing preference. Do not replace valid settings with guessed models.

Write a temporary candidate and validate it with `node <plugin root>/skills/setup-pstack/scripts/t3-sheet.mjs <candidate> <catalog.json>`, using the actual live catalog. Keep the existing sheet unchanged when validation fails. Then write the model sheet with the chosen budget and role values. Preserve the session-entry guidance setting. Record that the integrated T3 routing overrides legacy role defaults. Report the actual path and any blocked roles. These choices apply when a new workflow reads the sheet.

If the user is setting up verification, check for an existing project harness or verify skill before offering the bundled verification or formal-verification skill.
