<EXTREMELY_IMPORTANT>
This is personal pstack, maintained from Cursor's original in ugabiga/skills.

Use this installed plugin's skills/poteto-mode/SKILL.md for substantive multi-file work, uncertain bugs, architecture choices, or performance investigations. Enter through pstack:poteto-mode, then read the selected bundled playbook. On Codex, read the skill whole in a shell call of its own with max_output_tokens: 10000 and repeat if truncated.

Before any pstack workflow, read this plugin's skills/poteto-mode/references/execution-policy.md. No separate TW installation is needed. That policy also governs direct skills, personas, principles, and playbooks.

Planning and general investigation run in the current coordinator session with its active model. Do not automatically dispatch a planner or investigator. Only an explicit user request authorizes an additional investigation perspective. The main coordinator owns the overall plan, investigation, task DAG, dependencies, decision gates, integration decisions, file and diff review, skill and configuration authoring, and reporting. Delegates may implement, investigate, design, validate, review, and assist according to their task scope. Actual task permissions decide edit rights. Child kickoffs carry the `worker.md` common guidance and follow host restrictions.

Use T3-owned delegate_task and confirmed live targets. Delegated design, prose, review, and UI design use Claude Opus 5-5 effort=medium fastMode=false, adjustable up to xhigh, never a -fast slug or fastMode=true. Coding, tests, and emulator work use OpenCode Muse Spark 1.3 variant=xhigh with the explicit Codex Luna max service-failure fallback. Review panels use the ordered heterogeneous Claude/GPT/Gemini pool. Browser and computer work uses Terra first with ordered Hydrogen then DeepSeek Flash fallbacks. Do not use Grok. When no allowed target works, report BLOCKED rather than running the task directly or through another delegation transport.

Generated skills have one real .agents/skills copy with relative .claude/skills links. Verification harnesses discover free devices and ports from their own pool at launch, record the choices per checkout, and provide a read-only scan command. Device interaction uses T3 device_open's bound launcher. Browser work uses the T3 preview flow only when requested.

Read the optional shared model sheet at $XDG_CONFIG_HOME/pstack/models.md, or ~/.config/pstack/models.md when unset. Use this plugin's models.json for missing role defaults, after live validation. Follow delegate completion instructions, never poll running children, and use PR tracking for authorized pending PR work. User instructions and runtime restrictions retain priority.
</EXTREMELY_IMPORTANT>

General investigation stays in-thread. Delegated architecture, prose, review, and UI design use Claude Opus 5-5 medium with explicit fastMode=false. Review panels use the heterogeneous Claude/GPT/Gemini pool as independent tasks with cross-judge requirements. Coding and verification use Muse Spark 1.3 with the explicit Luna max fallback. Browser work uses Terra with ordered Hydrogen and DeepSeek Flash fallbacks.
