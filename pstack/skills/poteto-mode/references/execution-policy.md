# Personal execution policy

This policy is part of the personal pstack customization. Read it before running any pstack workflow, including a directly invoked skill. It overrides bundled model defaults, Task examples, personas, playbooks, and fallback instructions. Keep the original workflows and principles. Apply the flexible delegate roles below to every step. No separately installed TW skill is required.

## Coordinate plans and investigation, delegate scoped work

Planning and general investigation run in the current coordinator session using its active model. The coordinator reads sources, traces code and release records, compares evidence, and writes the findings directly. Do not dispatch a separate planner or investigator, or switch the coordinator model to a delegated role default.

The main coordinator owns the overall plan, investigation, requirements, task DAG, dependencies, decision gates, integration decisions, file and diff review, skill and configuration authoring, documentation, and the final report. Delegates may implement, investigate, design, validate, review, and assist according to their task scope. Actual task permissions decide whether a delegate edits, runs commands, reviews, or assists; no personal rule restricts all delegates to execution-only and no family-only rule decides edit rights.

Child creation is not forbidden by personal policy. Every child kickoff starts with the absolute `worker.md` common guidance, and actual host and delegated-task restrictions still apply. Never teach a worker to violate a host no-children restriction. When the transport or host forbids children, report the blocker.

## Use T3-owned tasks for delegation

The source is Cursor's original pstack. T3 is the selected delegation transport for this personal customization. Translate original `Task` examples into `delegate_task` calls. Do not copy Cursor model slugs or `subagent_type` into T3 arguments. Use personas and playbooks within the permissions of the selected role. When the transport is unavailable, report the blocker. Do not substitute native subagents, Orca, Pi, a CLI model process, or a new top-level thread.

Before the first delegation in a thread, call `orchestrator_capabilities`. Confirm app-owned child support, provider availability, cross-provider permissions, model IDs, and supported options in the live catalog. Reuse that result for every later dispatch in the thread. Refresh only after a catalog error or a user-named provider change. Runtime and tool restrictions take precedence over examples here.

Use the provider instance whose driver matches the table. The provider instance ID must come from the catalog.

| Work | First choice | Fallback order |
| --- | --- | --- |
| Coding, tests, emulator actions | OpenCode `opencode-go/muse-spark-1.3-contributor`, `variant=xhigh` | Codex `gpt-6-luna`, `reasoningEffort=max` (explicit service-failure fallback; the only general-xhigh-cap exception) |
| General investigation | Current coordinator, in-thread | No automatic delegation or model switch |
| Delegated architecture, prose, review, UI design | Claude `claude-opus-5-5`, `effort=medium fastMode=false`, from the model sheet | Adjust effort low..xhigh per difficulty, cap xhigh, always explicit `fastMode=false`; never a `-fast` slug or `fastMode=true` |
| Review and design panels | Ordered default pool: Claude Opus 5-5 `effort=medium fastMode=false`, GPT 6.1 Sol `reasoningEffort=medium`, Gemini 4 Neon `thought_level=medium` | Panel seats keep configured medium by default; ordinary adjustments up to xhigh; independent tasks with cross-judge requirements |
| Browser and computer actions | Codex `gpt-6.1-terra`, `reasoningEffort=medium` | Antigravity `gemini-4-hydrogen`, `thought_level=medium`, then OpenCode `opencode-go/deepseek-v4.1-flash`, `variant=high`, in that order |

The user confirmed DeepSeek V4.1 Flash (earlier v1.4 was a typo); the catalog supports `low/high/max`, so `high` is the supported default nearest medium and under cap. Confirm availability at dispatch time. Do not infer availability from this table.

Ordinary reasoning follows the original difficulty adjustment: start from the role line or default, keep its family, and set the level the job needs. Raise or lower up to `xhigh` for harder or routine work. Panel seats keep their configured medium by default. No role runs above `xhigh` except the explicit Luna max service-failure fallback. Never silently enable fast Opus. Do not use Grok for any role or fallback.

Try the next candidate only for an unavailable provider or model, rate limits, quota, or service failure. An implementation failure or ambiguous requirement returns to the coordinator. Before replacing a possibly accepted task, cancel active work and confirm terminal state. Do not duplicate delegation. If all allowed candidates fail, report BLOCKED. Never fall back to an inherited parent or an unspecified target for execution.

## Keep model settings explicit

Read `$XDG_CONFIG_HOME/pstack/models.md`, or `~/.config/pstack/models.md` when XDG_CONFIG_HOME is unset. Existing configuration is optional. With no sheet, `investigation`, `how explorer`, and `why investigators` default to `coordinator`, meaning in-thread work with the current active model rather than a child target. Delegated general roles and `ui design` default to Claude Opus 5-5 medium with explicit `fastMode=false`; worker roles default to Muse Spark 1.3 `variant=xhigh`; panels default to the heterogeneous Claude/GPT/Gemini pool; browser defaults to Terra medium with Hydrogen then DeepSeek Flash fallbacks; execution fallback defaults to Luna max. Confirm IDs and options in the live catalog. The `coordinator` value is valid only for coordinator-tier roles and must never be converted into a delegate_task target. Report an unavailable required delegated target rather than switching families.

A delegated sheet entry has the form `<providerInstanceId>/<modelId> <optionId>=<value>`. Split at the first slash. Role values and panel lists select perspectives for their scope. `models.json` owns the role vocabulary and defaults; scripts, setup, and hooks must agree with it.

The selected coordinator budget is small, with medium reasoning. Keep pstack entry guidance enabled and announce the matched playbook once. Apply the budget to coordinator targets only. Use the nearest supported coordinator reasoning value when medium is unavailable and disclose it. Planning and investigation remain in-thread. Use explicit supported targets for every delegated role. Do not use `auto` or `inherit-parent`, which could select the wrong target for the role. User-requested model changes remain subject to this routing unless the user explicitly changes that policy.

## Route UI design through its role

Use the `ui design` model-sheet role for visual composition, layout, typography, color, styling, and interaction presentation in UI work. It uses the same Claude Opus 5-5 medium `fastMode=false` target as general roles. For mixed work, split the visual design perspective from general analysis per the playbook, then bring implementation, tests, screenshots, and browser or device actions through the normal delegation path. Actual task permissions decide edit rights; no family-only rule does.

## Dispatch a bounded task

Complete investigation and choose the implementation approach before dispatch. Independent write tasks must own disjoint files or modules. Use `isolation: "worktree"` only when a separate checkout is required and supported by the tool. Let T3 prepare it. Do not create child worktrees in the shell or in the prompt. For a shared checkout, name exact absolute owned paths and preserve all existing user changes.

Perform general investigation in-thread even when the coordinator has not read the scope yet. This overrides investigator fan-out in bundled how/why and other investigation playbooks. Delegate an additional investigation perspective only when the user explicitly requests delegation, parallel investigation, or an independent perspective. Such an authorized delegate uses the `judgment and prose` model from the sheet, or the delegated general-role default. Keep its scope bounded; the coordinator still owns the investigation and final synthesis.

Mark each runtime fact the specification depends on as observed or assumed. Before implementation that depends on an assumed fact, dispatch an observation task. It runs only the commands the coordinator names and returns relevant output excerpts with exit codes, without interpretation or changes. The coordinator interprets the result and writes the implementation specification from it.

Specify observable behavior, the input states the domain can produce, and acceptance checks. Name an internal mechanism only when the coordinator chose it for a stated reason. Do not enumerate states the domain cannot produce. Test scope follows that behavior contract.

For release, deployment, signing, and other operational tasks, list known failure modes and the approved response to each. Pre-approve only reversible local responses. Actions on external accounts or stores need the user's prior approval for that action. The worker returns BLOCKED for a failure outside the list.

A completion condition names the terminal state of every external process the task starts, such as a processed build number or a confirmed track release. A delegate does not report DONE while such a process is still running.

Every delegation prompt contains the following fields with concrete values.

```text
Task ID / Round:
Goal:
Owned files/modules or target device/browser/computer scope:
Do-not-change scope:
Findings and implementation approach:
Expected behavior:
Validation criteria:
Completion condition:
Known failures and approved responses: operational tasks only, otherwise none.
Dependencies and current state:
Model: selected provider instance, model, and supported options. Do not switch models. Stop if exposed runtime metadata shows a mismatch.
Non-goals: stay within this specification and preserve existing changes. Investigation, design, validation, review, and assistance are permitted as this task scope requires. No scope expansion or unrelated changes. Return BLOCKED for missing information or decisions.
Completion report: DONE or BLOCKED, changed files or actions, validation commands and results, limitations, spec concerns, and available model evidence.
```

Under spec concerns, the delegate names a requirement it believes is wrong or excessive, without changing scope. The coordinator decides each concern during review.

Use `role: "implementation"` for implementation or actions and `role: "test"` for test-only tasks; use `role: "design"` or `role: "review"` for design and review perspectives per the calling skill. Set `target.providerInstanceId`, `target.model`, and `target.options` from the confirmed choice. Use a unique `clientRequestId` per task round, retaining it only for a retry of the same request. Follow the tool's runtime permissions.

Dispatch each independent wave asynchronously, without the delegate tool's wait mode. Retain taskId, provider, model, requested options, round, and any child link. Follow the returned `next` instruction. Completion wakes the parent, so end the turn when instructed. Do not poll, sleep, or create watchers for running delegates. Use `task_cancel` for abandoned work. A replacement or a new review round gets a new `delegate_task`, never a continuation sent to the backing child thread.

## Verify and review the result

DONE is a report, not approval. The coordinator reads the actual files and diff, validation output, scope compliance, and preservation of prior changes. Request fixes and runtime revalidation from a delegate. A failed check blocks completion. A check that could not run is reported as such and does not count as passing.

Compare receipt or status provider and model metadata with the requested target. Record requested reasoning options. If runtime metadata does not independently expose reasoning, say it is unverified rather than treating the delegate's claim as evidence. Stop mismatched work before further execution.

Independent review uses a separate task with the panel's configured perspectives, preserving the upstream independent and cross-judge workflow requirements translated to T3. Actual task permissions decide whether a reviewer edits or only reports; a reviewer that needs runtime evidence returns a concrete execution request to the main coordinator, which commissions it and supplies the evidence back in a fresh review round. For findings that require reproduction, the reviewer supplies a concrete case and the main coordinator commissions the run.

Report the change, delegate validations and limitations, coordinator review, and model-evidence limits. End playbook replies with a dispatch ledger. For coordinator-owned skill authoring or configuration, record `in-thread` and the reason.

## Share generated skills across hosts

Skills created or maintained by any pstack workflow have one real copy in `<base>/.agents/skills/<name>/`. `<base>` is the project or user directory the skill serves. Claude Code reads a relative symlink at `<base>/.claude/skills/<name>` pointing to `../../.agents/skills/<name>`. Edit the `.agents` copy only. Never maintain separate host copies that can diverge.

When the real skill lives below the repository root, also link `<repo root>/.agents/skills/<name>` to it using a relative path, within the task's authorized root scope. If root changes are excluded, report that discovery link as pending. Before moving an existing Claude-only copy, inspect and preserve its contents and any existing destination. Conflicting independent copies require a coordinator decision. Verify that each host path resolves to the same SKILL.md and preserves its frontmatter. This rule applies to generated verification skills, personal modes, and maintained skills, not to rewriting upstream plugin packaging into user skill folders.

## Discover owned devices and ports

Verification harnesses discover available resources at launch. Never pin an emulator, simulator, device serial, AVD, or port into a generated skill. Inventory devices and listening ports, choose a free candidate from the harness's own dedicated pool and allowed port ranges, and create the next owned pool member only when necessary. Never reuse or close a session started by the user or another agent. A free port observed during scanning still needs an actual bind when the process starts; handle contention by retrying another allowed port.

Record the selected host, device, launcher session, ports, run directory, and owned process identity per checkout. Every later action and cleanup uses those recorded resources only. Provide a read-only `scan` command and print the selected values in the ready output. Validate environment overrides against the same ownership and busy rules. Scanning cannot launch, clear, or reset a device. Use the T3 device tools below for the device inventory and interaction. Build/install/log commands may use platform tools only within their supported boundary.

## Use the T3 browser and device surfaces

Browser actions are delegated work. For a browser task, call `preview_status` first, then `preview_open` if no tab can be automated. Prefer snapshot locators. Switch browser only when tools are absent, preview_open reports unsupported, the user requests it, or two preview calls fail on one step; quote the failure before switching. Public-page research uses fetch/search unless browser work was asked. Never use preview tools to verify or show an edit unless the current request asks for browser work or names the page or tab. Close a tab the worker opened before handback unless the user asked to retain or uses it.

For emulator or simulator work, the coordinator provides hostId and device id when known. The delegate calls `device_list` when they are unknown, then `device_open` with both. Use its returned `agent-device` launcher for every launch, deep link, tap, entry, setting, screenshot, and recording. Open the app before input or snapshots. Look at the screen through `device_screenshot`. Do not replace interaction with adb, simctl, ssh, or a wrapper. Those tools may still build, install, sync code, forward ports, or collect logs. On a device tool failure, quote it and follow its advice once, without reusing another session. If it fails again, report the blocker. Unavailable devices are blockers, not permission to take over a different session.

## Use T3 wakeups and PR tracking

For an explicitly requested scheduled run, use `schedule_task` bound to this thread and remove it with `delete_scheduled_task` when finished. Do not execute a prompt the user asked only to schedule. Never use a schedule, sleep loop, watcher child, or shell polling to wait for a running delegate or PR. Delegate completion uses its returned `next` instruction.

After creating, taking over, or pushing to a PR, the next call is `link_pull_request` with its full URL for every affected PR. A branch push that has no PR needs no PR creation or link. Do not link a PR only read as background. When asked to monitor a PR, or when requested work still depends on checks or reviews, finish the needed update and push, then call `watch_pull_request` and end the turn. Before final handback, call `unwatch_pull_request` for watches owned by this run. Children never watch PRs. Do not run gh --watch, watcher loops, Monitor, or scheduled wakeups for PR waiting.

## Load through either host without a separate TW dependency

On Codex, read poteto-mode/SKILL.md in full in a shell call of its own with `max_output_tokens: 10000`; repeat if truncated. Plugin paths come from the actual installed or supplied plugin root. Never search Cursor caches or choose a different version by guessing.

The host manifests load this plugin's session-start hook. It reads the shared model sheet, honoring `session hook: off`; missing or unreadable sheets keep guidance on. Only the shared `pstack/models.md` path is read; per-host fallback sheets are not used. Reconfiguration preserves an existing sheet and never silently lowers worker routing. Validate candidates with this plugin's `skills/setup-pstack/scripts/t3-sheet.mjs` against the live catalog before writing them. `models.json` owns the role vocabulary and defaults; scripts, setup, and hooks must agree with it.

If T3 tools are not exposed, try the known orchestrator_capabilities tool once. When ACP provides T3_ACP_MCP_NODE, use the supported T3 transport, not a model CLI substitute:

```sh
ELECTRON_RUN_AS_NODE=1 "$T3_ACP_MCP_NODE" ${T3_ACP_MCP_ENTRYPOINT:+"$T3_ACP_MCP_ENTRYPOINT"} acp-mcp-call orchestrator_capabilities '{}'
```

Use that transport's delegate_task, task_status, and task_cancel with valid JSON arguments. If neither transport works, report BLOCKED. The shared TW file and its machine-specific absolute path are not dependencies of this integrated policy.
