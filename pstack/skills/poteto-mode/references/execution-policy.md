# Personal execution policy

Read this policy before any pstack workflow. Keep upstream roles, principles, automatic triggers, and workflow steps. Personal changes select T3 transport and the role models below; they do not replace upstream delegation with an execution-only worker contract. User instructions and actual host permissions take precedence.

## Upstream roles and investigation

The chat receiving `/poteto-mode` runs the playbook, owns the todo list and direct delegations, reviews every delegate's work, and writes its own final summary. Delegates perform the code-writing and helper tasks the upstream skill assigns, including investigation, explanation, design, and review. Follow each routed skill's responsibilities and read-only requirements.

General investigation follows upstream. `/how` starts one read-only delegate that explores and explains in one pass, then presents its explanation with light edits. `/why` answers from commits, PR discussion, and other records without inventing an investigator fan-out. The investigation playbook traces the code and routes motivation questions through `/why`. The `investigation` role itself is `coordinator`: the active main session investigates directly with its current model, without switching to Claude or launching a separate investigator. This does not change `/how`'s read-only explainer delegate or other explicitly routed roles.

Keep upstream child-creation behavior and the `worker.md` first-line grounding rule. Do not add a personal blanket ban on nested agents. Host restrictions still apply; a host that forbids children cannot be overridden by this skill. All permitted children use T3 and the configured role model.

## T3 transport

Translate upstream `Task` calls to T3 `delegate_task`, preserving the role/persona and read-only or editing scope. Do not pass Cursor `subagent_type` or Cursor model slugs as T3 arguments. Use the actual supplied or installed plugin root. Do not search Cursor caches or guess a package version.

Before the first delegation, call `orchestrator_capabilities`. Confirm provider instances, model IDs, options, and task support in its live catalog. Reuse the catalog unless an error or user-named provider change requires refresh. If T3 is unavailable, report the blocker; do not substitute native agents, Orca, model CLIs, or top-level threads. Let T3 prepare any separate checkout.

Dispatch independent work asynchronously and follow the returned completion instruction. Do not poll running tasks. Cancel abandoned or replaced work before dispatching a replacement.

## Role models

Read `$XDG_CONFIG_HOME/pstack/models.md`, or `~/.config/pstack/models.md` when unset. `models.json` owns the role vocabulary and missing-role defaults. Entries name explicit provider/model targets and supported options, split at the first slash. Validate a candidate against the live catalog before replacing the shared sheet. Do not silently use `auto`, `inherit-parent`, or an unspecified model.

| Work | First choice | Ordered service-failure fallbacks |
| --- | --- | --- |
| Coding, bug fixes, emulator actions | Antigravity `gemini-4-neon`, `thought_level=medium` | Codex `gpt-6-luna`, `reasoningEffort=max`, then OpenCode `opencode-go/muse-spark-1.3-contributor`, `variant=xhigh` |
| Tests and verification | OpenCode `opencode-go/muse-spark-1.3-contributor`, `variant=xhigh` | None configured; report service unavailability |
| General investigation (`investigation`) | Current coordinator model, in-thread | No automatic model switch |
| Delegated explanation, architecture, prose, review, UI design | Claude `claude-opus-5-5`, `effort=medium fastMode=false` | No unconfigured family change |
| Review and design panels | Claude Opus 5-5 medium `fastMode=false`, GPT 6.1 Sol medium, Gemini 4 Neon medium | Preserve configured independent and cross-judge steps |
| Browser and computer actions | Codex `gpt-6.1-terra`, `reasoningEffort=medium` | Antigravity `gemini-4-hydrogen`, `thought_level=medium`, then OpenCode `opencode-go/deepseek-v4.1-flash`, `variant=high` |

Test and verification tasks always use the dedicated `verification` role, Muse Spark 1.3 `variant=xhigh`, including test writing, regression tests, harness runs, and acceptance checks. This role takes precedence over `swarm workers` and other calling-skill model defaults for test/verification work; do not use the coding fallback chain for it. Keep implementation and verification as separate task scopes when their models differ.

The worker role starts at Neon medium. Its `execution fallback` list is exactly Luna max followed by Muse Spark 1.3 xhigh. Keep these execution levels fixed. Try the next target only for unavailable provider/model, quota, rate limits, or service failure. Do not skip an `opencode-go/*` fallback model by assuming it will fail because it is on the same plan or subscription as an earlier failing `opencode-go/*` model; actually attempt each configured fallback target in order before moving on or reporting BLOCKED. A failed implementation check is a fresh fix round on the current eligible target, not grounds for silently changing model. If all configured targets fail, report BLOCKED. Never run duplicate accepted tasks.

Other roles retain upstream difficulty adjustment within their configured family up to xhigh; panel seats keep their configured medium by default. Luna max in worker/execution-fallback roles is the only above-xhigh exception. Claude Opus always has explicit `fastMode=false`, never a `-fast` slug. Grok is excluded from all roles and fallbacks. Browser fallback order is unchanged; DeepSeek Flash high is its supported under-cap default.

The selected coordinator budget remains small with medium reasoning. This does not change the fixed execution levels or switch the active coordinator model. Keep entry guidance enabled. UI visual composition, layout, typography, colors, and interaction presentation use the `ui design` role.

## Upstream briefs, retries, and review

Keep briefs as upstream specifies: the first line is `Read <absolute poteto-mode path>/worker.md before anything else.`, followed by the goal and task, plus the absolute `poteto-mode/SKILL.md` path for a poteto-agent. Add the specific scope and success criteria required by the calling playbook. Do not require a personal Task ID/Goal/Owned files/Validation/Completion template, an observation-only prerequisite task, or extra approval gates. The bar in the kickoff is the whole bar.

Keep upstream fresh-agent behavior through T3. A fix, follow-up, retry, or next queue item gets a fresh `delegate_task` with the original brief, later directives, and prior report and branch. Upstream permits reuse only when costly state remains in the agent, such as its checkout, uncommitted changes, or a running process. Use that exception only through a supported T3 continuation that the host permits; if the host requires a fresh task, transfer the needed state into a fresh task. Never use a new top-level thread as a continuation substitute. Every new delegate review or re-check is a fresh task when T3 requires it.

Review actual artifacts and evidence and write your own summary as upstream requires. Preserve the routed skill's independent-review and cross-judge steps. Review delegates may run checks when their task and host permit; do not impose a personal report-only rule. Record requested model options, confirm available provider/model receipt evidence, and distinguish unexposed runtime reasoning from verified metadata. End playbook replies with a concise dispatch ledger.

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
