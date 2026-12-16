# Personal integration sources

The base remains Cursor original pstack in this repository, pinned initially by the `personal/upstream-base` tag. Personal commits are maintained on `main`. Do not replace the whole pstack tree with a generated T3 port when updating upstream.

The integrated execution policy carries the TW role split, model routing and reasoning rules. The cross-host skill layout and owned-resource discovery rules were recovered from the user's local 2.1.0 policy and the user's previous local migration records. They are maintained in the repository now; the local migration script is not a runtime dependency.

The supplemental skills `deslop`, `fix-ci`, `fix-merge-conflicts`, `get-pr-comments`, `make-pr-easy-to-review`, `thermo-nuclear-code-quality-review`, `thermo-nuclear-review`, `thermos`, and `what-did-i-get-done`, plus the two thermo reviewer personas, were recovered from the locally installed t3-pstack 2.2.0 package. That package is distributed by Christian Bager Bach Houmann at https://github.com/chhoumann/t3-pstack under MIT, based on Lauren Tan's pstack. Their execution and review roles are adapted to the personal policy. Keep the upstream licenses and original author credits.

The T3 sheet grammar and host hook behavior are based on the same installed package. The option-catalog compatibility behavior was also present in the user's local apply-tw-policy.py. The new tests exercise the actual checker and hooks without calling paid models, starting devices, creating PRs, or changing real user settings.

## Preserve these items on updates

- The shared execution policy is reachable from every skill, playbook, and persona.
- Claude and Codex generated skills share one real copy with relative links.
- Harnesses choose free owned devices and ports, record them per checkout, and expose read-only inventory.
- Model sheets and missing-role defaults preserve roles, allowed families, worker reasoning maximum, and supported catalog options.
- Session hooks respect on/off, use their own plugin root, and never require a separate TW skill.
- T3 browser, device, scheduling, delegate completion, and PR tracking rules replace incompatible Cursor runtime instructions.
- Both host manifests and marketplace entries point at this pstack package.
- Supplemental skills and their supporting personas remain available.

Run `node pstack/scripts/verify-personal.mjs` and `node --test pstack/tests/personal/*.test.mjs` before installing an updated build. A structural check does not prove model compliance or create runtime ACL enforcement. Live browser, device, scheduled-run, and real PR scenarios are performed only when an actual task calls for them.

## Validation record for this integration

The 2026-10-31 runtime round passed 46 personal tests, the repository structural guard, shell syntax and ShellCheck, and the real model sheet plus omitted-worker defaults against a saved catalog. Reproductions covered renamed provider instances, exact allowed model IDs, independent speed options, inline legacy commands, lost marketplace entries, manifest versions, and empty frontmatter. Host validation accepted the plugin package and marketplace. Validating hooks.json as a standalone plugin manifest is not a supported hook-schema check; hook subprocess tests cover its actual entry behavior.

The main coordinator reviewed files and diffs and accepted the tested fixes. Two independent Claude review requests failed at startup with an API rate limit. No independent review verdict or merge-ready approval is claimed. The changes are maintained on the personal branch and local installation is reversible. No PR or merge is part of this update. Independent review remains outstanding; code tests do not replace that verdict.

## 2026-11-02 model routing

General coordinator roles and panel pools now use GPT 6.1 Sol with medium reasoning. The dedicated `ui design` role uses Claude Opus 5.5 with medium effort for UI visual composition, layout, typography, color, styling, and interaction presentation. General UI-feature logic and code review remain GPT work. Independent general reviews use separate GPT tasks rather than different families. Execution models, fallback order, and worker reasoning maxima are unchanged.

The shared model sheet remains the machine-wide role configuration. Maintain source defaults and routing instructions here, then keep the active Codex and Claude installations consistent. Butter and Factory use `pstack:poteto-mode`, matching the enabled `pstack@skills` plugin.

## 2026-11-03 sparse-checkout link guard

Upstream keeps adding `third_party` plugins, and the personal checkout uses sparse checkout without `third_party`. `verify-personal.mjs` now reports a new Markdown link whose target is tracked in `HEAD` but absent from the working tree under sparse checkout as inherited rather than as a problem, so each upstream plugin addition no longer fails the structural guard. Broken links that are not tracked in `HEAD` still fail. Version moves to `0.15.36-personal.4`.

## 2026-11-04 model-invocable poteto-mode entry

Project instructions in Butter and Factory tell agents to follow `pstack:poteto-mode` without the user typing the command. The upstream `disable-model-invocation: true` frontmatter hid the skill from the model, so agents reported it as blocked and skipped the workflow. `poteto-mode` now drops that flag so agents can enter it through the Skill tool. Bundled leaf skills keep the flag because poteto-mode reads them by relative path. Version moves to `0.15.36-personal.5`.

## 2026-11-06 delegation dispatch rules

T3 thread records from 2026-11-02 to 2026-11-06 showed repeated execution rounds from guessed runtime facts, specifications that dictated internal mechanisms and unreachable states, operational blockers returned one at a time, workers reporting DONE before an external build finished, wait-mode dispatches, and repeated capability checks. The Dispatch section now requires observed-or-assumed marking with observation tasks before dependent implementation, behavior-level specifications, pre-approved reversible responses to known operational failures, terminal-state completion conditions, and a spec concerns field in worker reports. Capability results are reused within a thread, dispatch avoids wait mode, and investigation perspectives are not delegated for questions the coordinator has already answered. Roles, models, and worker reasoning are unchanged. The pre-change policy is tagged `backup/execution-policy-pre-delegation-opt-20261106`. Version moves to `0.15.36-personal.6`.

## 2026-11-22 upstream 0.15.46 merge

Merged `upstream/main` at `792440e` (pstack `0.15.46`) into `t3/update-to-latest-1`. Preserved personal execution policy, TW/T3 routing, GPT 6.1 Sol medium coordinators, Claude Opus 5.5 medium `ui design` only, Muse Spark 1.3 `variant=xhigh` with Codex Luna `reasoningEffort=max` execution fallback, poteto-mode model invocation enabled, supplemental skills, manifests, hooks, tests, and tools.

Retained upstream workflow simplifications and statechart Windows/`\r\n` fixes. Personal policy entry links and model defaults override upstream Cursor model examples; `subagent_type`, Grok routes, and raw worktree creation remain prohibited. New `skills/poteto-mode/worker.md` starts with the execution-policy requirement, restricts child creation and review to the coordinator, and scopes the upstream child-spawning sentence to the coordinator. No new skills, personas, or playbooks required additional policy pointers. Accepted upstream removal of `orchestrate.md`, `check-plan` scripts, and simplified `why`/`how`/`architect` references; kept `reflect` reviewer templates still required by the preserved detailed `reflect` workflow. Extended the sparse-checkout link guard to also treat staged-but-unchecked-out `third_party` additions as inherited so new upstream plugins do not fail validation. Versions set consistently to `0.15.46-personal.1`.

## 2026-11-22 update validation (update-2)

`git sparse-checkout reapply` cleared the false unstaged deletions under sparse-excluded `harness/**` and `third_party/**` left by merge materialization; `git status --short` is clean and `git diff --check` passes. Commit `db54244` preserved. Installed the existing `fast-check 4.5.3` devDependency locally (`npm install --ignore-scripts --no-package-lock`, no global install, no lockfile/package changes). Personal checks pass: `verify-personal.mjs` exit 0 and `node --test pstack/tests/personal/*.test.mjs` 51/51 pass. Statechart suite with the dependency present: 374 tests, 303 pass, 1 fail, 70 skipped. The single failure is the committed upstream test `the launcher reached through an absolute and a relative symlink writes the committed chart on this Node` (`cli.test.ts:165`, `r.stderr` is `undefined` because `spawnSync` returns `ENOENT`, status `null`); an ephemeral reproduction shows the `linkedLauncher` helper builds a relative symlink from the `/var`-prefixed `os.tmpdir()` path while the kernel resolves through `/private/var` (`/var -> private/var`), so the stored `..` climb lands in nonexistent `/private/Users/...`. macOS-only test-helper artifact in identical upstream code; no source or test edits made. TLC-dependent tests skip without `tla2tools.jar`.

## 2026-11-22 user-approved model and workflow reconfiguration

Supersedes the strict TW role split with user-approved flexible delegate roles. Coordinator owns the overall plan, DAG, gates, and review. Delegates may implement, investigate, design, validate, review, and assist according to task scope; actual task permissions decide edit rights. Child creation is not forbidden by personal policy; every permitted child kickoff starts with absolute `worker.md` common guidance and follows host restrictions.

Model routing now owned identically by `pstack/models.json` and the shared sheet `~/.config/pstack/models.md`: general investigation/design/judgment/prose and UI design use `claudeAgent/claude-opus-5-5 effort=medium fastMode=false` (always explicit `fastMode=false`, never `-fast` slug or `fastMode=true`, ordinary difficulty adjustment up to `xhigh`); coding/test/emulator uses `opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh`; the explicit service-failure fallback `codex/gpt-6-luna reasoningEffort=max` is the only general-xhigh-cap exception; review/design panels default to the ordered heterogeneous pool Claude Opus 5-5 / GPT 6.1 Sol / Gemini 4 Neon at medium with independent cross-judge requirements; browser/computer first choice is `codex/gpt-6.1-terra reasoningEffort=medium` with ordered fallbacks `antigravity/gemini-4-hydrogen thought_level=medium` then `opencode/opencode-go/deepseek-v4.1-flash variant=high`. DeepSeek V4.1 Flash confirmed (earlier v1.4 was a typo); catalog supports `low/high/max`, so `high` is the supported default nearest medium and under cap. Grok excluded everywhere. Removed the personal small-task route and every link/paragraph bypassing architect/review/arena/how triggers; restored upstream automatic triggers and original skill/workflow steps with T3 transport only.

Previous live sheet backed up to `/tmp/pstack-models-before-20261122.md`. Candidate `/tmp/pstack-models-candidate.md` validated against saved live catalog `/tmp/pstack-model-catalog-20261122.json` with the updated checker before replacing the live sheet; live sheet now validates clean. Validation: `node pstack/scripts/verify-personal.mjs` exit 0 (`ok: personal integration structure valid`); `node --test pstack/tests/personal/*.test.mjs` 56/56 pass (hook 7 incl. new flexible-guidance test, t3-sheet 37, verify 12); `node pstack/skills/setup-pstack/scripts/t3-sheet.mjs <live sheet> <saved catalog>` ok (`every role line parses and dispatches on this T3`); `git diff --check` clean. New `execution fallback`, `browser and computer`, and `browser and computer fallbacks` roles added to `models.json` and the sheet with tiers `execution-fallback`, `browser`, `browser-fallback`. Manifests bumped consistently to `0.15.46-personal.2`. Statechart suite not run (out of scope for this change). Historical dated records above remain as history.

Provider/model evidence from the saved live catalog: `codex` driver lists `gpt-6.1-sol`/`gpt-6.1-terra` (`reasoningEffort` low..xhigh..max/ultra) and `gpt-6-luna` (`reasoningEffort` low..max); `claudeAgent` lists `claude-opus-5-5` (`effort` low..ultrathink, `fastMode` true/false); `antigravity` lists `gemini-4-neon`/`gemini-4-hydrogen` (`thought_level` low..xhigh); `opencode` lists `opencode-go/muse-spark-1.3-contributor` (`variant` minimal..xhigh) and `opencode-go/deepseek-v4.1-flash` (`variant` low/high/max). Validator rejects `max`/`ultra`/`ultrathink` outside the Luna fallback even when the catalog lists them, requires Claude `fastMode=false`, and enforces the ordered Hydrogen-then-DeepSeek fallback pair.

## 2026-12-02 upstream 0.15.50 merge

Merged `upstream/main` at `398a438` (pstack `0.15.50`) into the current update worktree. Retained upstream `/reframe`, its ambiguity guidance, and the Lean 4 statechart compiler, fixtures, tests, and documentation. Added the integrated personal execution-policy entry to the new `/reframe` skill. Resolved the two upstream manifest version conflicts and set all four plugin manifests plus the personal marketplace to `0.15.50-personal.1`.

Personal execution policy, model routing, hooks, supplemental skills, and host-specific packaging remain unchanged. The machine-wide model sheet and installed plugin caches are separate from this checkout and are not rewritten by this merge. Sparse checkout was reapplied after merging to preserve the existing checkout layout. Validation was delegated to OpenCode Muse Spark 1.3 with requested `variant=xhigh`; provider/model were confirmed by the dispatch receipt, while runtime reasoning was not independently exposed. Coordinator reviewed the actual merge diff and test logs. Structural guard and both whitespace checks passed; personal tests passed 56/56. Statechart passed 403 tests with 88 skips under `TMPDIR=/private/tmp`: 70 TLC cases require `tla2tools.jar`, and 18 live Lean cases require Lean v4.34.1. Default macOS TMPDIR reproduced the previously documented symlink-helper failure; the canonical-path rerun passed with no source edits. No new toolchains were installed. Full logs are at `/tmp/pstack-update-20261202-{verify-personal,personal-tests,statechart,statechart-canonical-tmpdir,diffcheck}.log`.

## 2026-11-25 coordinator-owned investigation

General investigation now runs in the current coordinator session with its active model, alongside planning. Unread sources no longer trigger an investigator delegate. Only an explicit user request permits an additional investigation perspective. The investigation, how explorer, and why investigators roles use the coordinator tier and literal coordinator value. The sheet validator accepts those in-thread roles without child-provider lookup and rejects child targets on them, while retaining explicit targets for delegated roles. Updated policy, entrypoint, investigation playbook, setup guidance, and session hooks agree. Other model routes remain unchanged. Version moves to 0.15.46-personal.3.

Validation: personal suite 57/57 passed, structural guard passed, candidate sheet passed against the saved 2026-11-22 catalog. No delegated model targets changed and no model executions were used for this configuration update.

## 2026-12-02 installed policy preservation

Recovered the existing uncommitted `0.15.46-personal.3` coordinator-in-thread policy, model tiers, sheet checker, regression test, hook guidance, and documentation from the main checkout before installing `0.15.50-personal.1`. The source patch is backed up at `/tmp/pstack-pre-install-20261202.patch`. This preserves the active local policy rather than reverting it to personal.2 defaults.

Preserved-policy validation: structural guard passed; personal tests 57/57 passed; the current shared model sheet passed syntax and role-policy validation (live catalog dispatch was not rechecked). Recovered model, policy, checker, test, hook guidance, and PERSONAL.md matched the main checkout byte-for-byte. Statechart source remains unchanged since its earlier passing suite.

## 2026-12-02 upstream roles and Neon-first execution

At the user's request, restored upstream general investigation, delegate duties, child creation, and concise goal/task briefs with `worker.md` grounding. Removed the coordinator-only investigation tier and the personal mandatory dispatch template and observation-task prerequisite. Restored `/how` to one read-only exploration/explanation delegate and retained `/why`'s record-based workflow. Upstream fresh-agent retries and costly-state reuse exception are expressed through supported T3 operations, subject to host restrictions. Removed the personal report-only restriction from Arena judges; its existing vendor preference was outside this request and is unchanged.

Execution routing for coding, bugs, tests, verification, and emulator work is now Antigravity `gemini-4-neon thought_level=medium`, then Codex `gpt-6-luna reasoningEffort=max`, then OpenCode `opencode-go/muse-spark-1.3-contributor variant=xhigh` for service failures, with fixed execution reasoning levels. Other delegated general, panel, UI, and browser routes remain unchanged. Versions advance consistently to `0.15.50-personal.2` for installation refresh. The model sheet checker and personal regression tests are updated alongside the source policy.

Validation: Antigravity reported `gemini-4-neon-medium` for requested `gemini-4-neon` with `thought_level=medium`. Personal tests passed 58/58, structural guard passed, and the candidate sheet passed the current live T3 catalog. Coordinator reviewed the actual validator diff and logs. The sole full-diff whitespace issue was an extra EOF blank line in coordinator-authored persona cleanup and was removed before commit. Statechart runtime was unchanged and not retested. Logs: `/tmp/pstack-routing-20261202-{verify,tests,sheet,diffcheck}.log`.

## 2026-12-02 dedicated Muse verification role

User changed tests and verification to OpenCode Muse Spark 1.3 `variant=xhigh` only. Added the `verification` role and tier, with the same missing-role default. Test writing, test execution, and acceptance verification use this role in preference to implementation/swarm defaults; no coding fallback chain applies. Coding and emulator execution remain Neon medium, Luna max, then Muse xhigh. Version advances to `0.15.50-personal.3`.

Coordinator edited and validated directly at user request after canceling the pending delegate (terminal status `interrupted`). Structural guard, live-catalog candidate validation, and whitespace checks passed; personal tests passed 60/60. Logs: `/tmp/pstack-verification-20261202-{verify,tests}.log`.

## 2026-12-02 coordinator model for investigation

Changed only the general `investigation` role to the `coordinator` tier and literal shared-sheet value. It uses the current session/model without a child or model switch. `/how` explorer/explainer, other delegated roles, coding fallback order, and dedicated Muse verification are preserved. Coordinator edited directly at user request. Personal tests 62/62 passed; structural guard, candidate validation against the saved live T3 catalog, and whitespace checks passed. Version `0.15.50-personal.4`.

## 2026-12-15 upstream 0.15.51 merge

Merged `upstream/main` at `ff7fef5` (pstack `0.15.51`, commit `aa9d1df`) into `t3/update-skills`. Retained upstream `/no-prose` skill, `/reframe` recipe addition, README and guide updates, and updated `eval.md` playbook controls (baseline piloting, `k >= 2` trials, deterministic grading before cross-vendor judging, swapped-order pairwise judging with verbosity-bias checks, transcript adherence and contamination audits, and blinded baseline-vs-variant pairs). Preserved the personal T3 judgment model (`claudeAgent/claude-opus-5-5 effort=medium fastMode=false`) and no-polling rule in `eval.md` step 4. Added the integrated personal execution-policy entry to `pstack/skills/no-prose/SKILL.md`. Updated all four plugin manifests and `.claude-plugin/marketplace.json` to `0.15.51-personal.1`.

Validation: `node pstack/scripts/verify-personal.mjs` exited 0; `node --test pstack/tests/personal/*.test.mjs` passed 62/62; `git diff --check` passed.

## 2026-12-16 worker-public and worker-private pools (0.15.51-personal.2)

At the user's request, replaced the per-work-kind execution roles (`feature, refactoring`, `bug-fix`, `perf-issue`, `hillclimb`, `swarm workers`, `verification`, `execution fallback`, `browser and computer`, `browser and computer fallbacks`) with two exact ordered pool roles. `worker-public` is OpenCode `opencode-go/muse-spark-1.3-contributor variant=xhigh` > `opencode-go/subq-savant-1.4-free variant=max` > `opencode-go/muse-ember-1.1-free variant=max` and runs coding, tests, verification, browser, and mobile device UI work. `worker-private` is Antigravity `gemini-4-hydrogen thought_level=medium` > Antigravity `claude-sonnet-5-5 thought_level=medium` > Codex `gpt-6-luna reasoningEffort=high` and runs computer (desktop app) work. SubQ and Ember max are the only above-xhigh exceptions; Terra, DeepSeek Flash, Neon worker routing, and Luna max were removed. Panels, Claude roles, and coordinator investigation are unchanged.

The coordinator edited directly. Personal tests 58/58 passed, the structural guard passed, and the candidate sheet passed against the 2026-12-16 live catalog before it replaced the shared sheet (previous sheet kept at `~/.config/pstack/models.md.bak-20261216`). The installed plugin cache is not rewritten by this change.

## 2026-12-16 align coding, panels, skills, and validation with original (0.15.51-personal.3)

At the user's request:
- Removed the fixed `worker-public` coding pool so coding has no separate fixed worker pool, matching original pstack. Kept `worker-private` for computer (desktop app) actions.
- Changed review and design panels (`architect runners`, `arena runners`, `arena cross-judge pool`, `interrogate reviewers`) to `coordinator` so the coordinator session runs them directly.
- Removed the 9 supplemental `t3-pstack` skills (`deslop`, `fix-ci`, `fix-merge-conflicts`, `get-pr-comments`, `make-pr-easy-to-review`, `thermo-nuclear-code-quality-review`, `thermo-nuclear-review`, `thermos`, `what-did-i-get-done`), the two thermo reviewer agents, and `LICENSE-t3-pstack`, keeping only base pstack skills and agents (`comment-sicko.md`, `poteto-agent.md`).
- Removed `pstack/scripts/verify-personal.mjs` and `pstack/tests/personal/` in favor of upstream plugin validation.
- Updated `pstack/models.json`, `~/.config/pstack/models.md`, `t3-sheet.mjs`, `execution-policy.md`, `session-start-context.md`, skills, playbooks, `PERSONAL.md`, and all four plugin manifests + marketplace to `0.15.51-personal.3`.
