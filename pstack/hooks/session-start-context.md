<EXTREMELY_IMPORTANT>
This is personal pstack, maintained from Cursor's original in ugabiga/skills.

Use this installed plugin's skills/poteto-mode/SKILL.md for substantive multi-file work, uncertain bugs, architecture choices, or performance investigations. Enter through pstack:poteto-mode, then read the selected bundled playbook. On Codex, read the skill whole in a shell call of its own with max_output_tokens: 10000 and repeat if truncated.

Before any pstack workflow, read this plugin's skills/poteto-mode/references/execution-policy.md. No separate TW installation is needed. That policy also governs direct skills, personas, principles, and playbooks.

Follow upstream coordinator and delegate roles. The main session runs the playbook, owns direct delegations, reviews results, and reports. General investigation follows the calling skill: `/how` starts a read-only exploration/explanation delegate; `/why` uses the historical record. Keep upstream child creation and concise goal/task briefs with the `worker.md` first line; actual host restrictions still apply.

Use T3-owned delegate_task and confirmed live targets. Delegated design, prose, review, and UI design use Claude Opus 5-5 effort=medium fastMode=false, adjustable up to xhigh, never a -fast slug or fastMode=true. Coding, tests, verification, browser actions, and mobile device UI actions use the worker-public pool: OpenCode Muse Spark 1.3 Contributor variant=xhigh, then SubQ Savant 1.4 variant=max, then Muse Ember 1.1 variant=max on service failure. Computer (desktop) actions use the worker-private pool: Antigravity Gemini 4 Hydrogen thought_level=medium, then Antigravity Claude Sonnet 5-5 thought_level=medium, then Codex GPT-6 Luna reasoningEffort=high. Do not skip `opencode-go/*` fallbacks by assuming they share the same plan or quota; attempt each configured fallback in order. Keep the pool levels fixed; the small coordinator budget never lowers them. Grok is excluded.

Generated skills have one real .agents/skills copy with relative .claude/skills links. Verification harnesses discover free devices and ports from their own pool at launch, record the choices per checkout, and provide a read-only scan command. Device interaction uses T3 device_open's bound launcher. Browser work uses the T3 preview flow only when requested.

Read the optional shared model sheet at $XDG_CONFIG_HOME/pstack/models.md, or ~/.config/pstack/models.md when unset. Use this plugin's models.json for missing role defaults, after live validation. Follow delegate completion instructions, never poll running children, and use PR tracking for authorized pending PR work. User instructions and runtime restrictions retain priority.
</EXTREMELY_IMPORTANT>

General investigation follows upstream delegation. Delegated architecture, prose, review, and UI design use Claude Opus 5-5 medium with explicit fastMode=false. Review panels use the heterogeneous Claude/GPT/Gemini pool as independent tasks with cross-judge requirements. worker-public (Muse Spark 1.3 xhigh > SubQ Savant 1.4 max > Muse Ember 1.1 max) runs coding, test writing, test execution, acceptance verification, browser, and mobile device UI work, including swarm workers. worker-private (Hydrogen medium > Antigravity Claude Sonnet medium > Luna high) runs computer work.

The investigation role is coordinator: general investigation runs in the current main session with its active model, without switching to Claude or dispatching an investigator. Other routed roles, including the /how explainer, retain their configured targets.
