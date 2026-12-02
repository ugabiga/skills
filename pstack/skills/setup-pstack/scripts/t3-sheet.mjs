#!/usr/bin/env node
// The T3 override sheet: one `<role>: <entry>` line per role, or a
// comma-separated list for a panel or fallback-list role.
// A delegated entry is
// `<providerInstanceId>/<modelId>` plus `<optionId>=<value>` pairs, or
// `inherit-parent` (alias `auto`). An entry maps one to one onto a
// `delegate_task` target, so this file is the only place the grammar lives:
// setup-pstack checks a sheet against the live `orchestrator_capabilities`
// catalog with it.
//
//   node t3-sheet.mjs <sheet.md> [<catalog.json>]
//
// With a catalog, prints one line per problem and exits 1 when there is any,
// after the "ok" line on success. Without a catalog only the grammar and the
// known role policy are checked, and success never claims live dispatch.
// Bad invocation or malformed inputs exit 2. This script never writes.
//
// Personal role policy (mirrors pstack/models.json and the integrated
// execution policy):
// - Delegated design/judgment/prose, investigation explanations (`how explorer`,
//   `how explainer`, `why investigators`), and ui-design tiers use
//   Claude Opus 5-5 only: claudeAgent/claude-opus-5-5 effort=<level>
//   fastMode=false. ALWAYS explicit fastMode=false, never a -fast slug or
//   fastMode=true. Ordinary difficulty adjustment may raise/lower effort up
//   to xhigh (low, medium, high, xhigh). Reject max/ultra/ultrathink even
//   when the catalog lists them. Grok is excluded.
// - Coding/test/emulator worker tier uses
//   antigravity/gemini-4-neon thought_level=medium (exact) as primary, and
//   may explicitly select one of the two exact fallback targets:
//   codex/gpt-6-luna reasoningEffort=max or
//   opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh.
//   Any other model or reasoning setting is rejected. Grok is excluded.
// - execution-fallback tier is the ordered two-target list
//   codex/gpt-6-luna reasoningEffort=max then
//   opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh, in that
//   exact order and with those exact reasoning settings. Luna max is the
//   only general-xhigh-cap exception.
// - Review/design panel tier lists one or more of the ordered default pool:
//   claudeAgent/claude-opus-5-5 effort=medium fastMode=false,
//   codex/gpt-6.1-sol reasoningEffort=medium,
//   antigravity/gemini-4-neon thought_level=medium. Panels accept those
//   Claude/GPT/Gemini identities only; each keeps its configured medium by
//   default with ordinary adjustments up to xhigh, Claude always with
//   explicit fastMode=false. Reject Grok or any other requested identity,
//   reject max/ultra/ultrathink, and preserve independent review semantics
//   (separate tasks, no family-only rule).
// - browser tier names exactly codex/gpt-6.1-terra reasoningEffort=medium
//   by default (adjustable low..xhigh, cap xhigh) on a codex driver.
// - browser-fallback tier is the ordered list
//   antigravity/gemini-4-hydrogen thought_level=medium then
//   opencode/opencode-go/deepseek-v4.1-flash variant=high, in that order.
//   Hydrogen adjusts low..xhigh; DeepSeek Flash uses variant high by
//   default (supported values low/high/max, but max exceeds the xhigh cap
//   and is rejected, so high is the nearest-medium default under cap).
// - Every role must name an explicit target:
//   `inherit-parent`/`auto` is rejected so routing stays explicit.
// - A role with no line runs on its tier default, so each default is
//   validated with exactly the same rules as an explicit entry.

import { existsSync, readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const INHERIT = ["inherit-parent", "auto"];
const HOOK_VALUES = ["on", "off"];
// Ordinary cap: no role runs above xhigh except the explicit Luna max
// service-failure fallback. Values stronger than xhigh.
const OVER_CAP = new Set(["max", "ultra", "ultrathink"]);
// Recognized reasoning option identifiers. thought_level counts as reasoning.
// Other options (for example a speed preset with low/high values) are not
// reasoning and are never capped.
const REASON_IDS = new Set(["variant", "effort", "reasoningEffort", "thought_level"]);
// Reasoning strength, strongest first (used only to test catalog overlap).
const REASON_RANK = ["ultrathink", "ultra", "max", "xhigh", "high", "medium", "low", "minimal", "none"];

// Exact known model IDs by tier. Provider instance names are never used for
// routing; each model owns its expected driver, verified against the catalog.
const KNOWN = {
  "claude-opus-5-5": { label: "Claude Opus 5-5", driver: "claudeAgent", reasonOption: "effort", allowed: ["low", "medium", "high", "xhigh"], needsFastModeFalse: true },
  "gpt-6.1-sol": { label: "GPT 6.1 Sol", driver: "codex", reasonOption: "reasoningEffort", allowed: ["low", "medium", "high", "xhigh"] },
  "gemini-4-neon": { label: "Gemini 4 Neon", driver: "antigravity", reasonOption: "thought_level", allowed: ["low", "medium", "high", "xhigh"] },
  "opencode-go/muse-spark-1.3-contributor": { label: "Muse Spark 1.3", driver: "opencode", reasonOption: "variant", allowed: ["minimal", "low", "medium", "high", "xhigh"] },
  "gpt-6-luna": { label: "GPT-6 Luna", driver: "codex", reasonOption: "reasoningEffort", allowed: ["max"], fallbackOnly: true },
  "gpt-6.1-terra": { label: "GPT 6.1 Terra", driver: "codex", reasonOption: "reasoningEffort", allowed: ["low", "medium", "high", "xhigh"] },
  "gemini-4-hydrogen": { label: "Gemini 4 Hydrogen", driver: "antigravity", reasonOption: "thought_level", allowed: ["low", "medium", "high", "xhigh"] },
  "opencode-go/deepseek-v4.1-flash": { label: "DeepSeek V4.1 Flash", driver: "opencode", reasonOption: "variant", allowed: ["low", "high"] },
};

// Exact model+reasoning pairs allowed on worker and execution-fallback tiers.
const WORKER_EXACT = {
  "gemini-4-neon": { option: "thought_level", value: "medium" },
  "gpt-6-luna": { option: "reasoningEffort", value: "max" },
  "opencode-go/muse-spark-1.3-contributor": { option: "variant", value: "xhigh" },
};

// List-semantics tiers: panel, browser-fallback, and execution-fallback accept comma lists.
const LIST_TIERS = new Set(["panel", "browser-fallback", "execution-fallback"]);
const FALLBACK_LIST_TIERS = new Set(["browser-fallback", "execution-fallback"]);

// Throws on a malformed entry; returns null for an inherit alias.
// `true`/`false` option values become actual booleans so scalar catalog
// values (strings or booleans) compare consistently.
export function parseEntry(text) {
  const [target, ...pairs] = text.trim().split(/\s+/);
  if (INHERIT.includes(target)) {
    if (pairs.length) throw new Error(`"${text.trim()}": ${target} takes no options`);
    return null;
  }
  const match = target.match(/^([A-Za-z0-9_-]+)\/([A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*)$/);
  if (!match) throw new Error(`"${text.trim()}" does not start with <providerInstanceId>/<modelId>`);
  const options = Object.create(null);
  for (const pair of pairs) {
    const option = pair.match(/^([A-Za-z0-9_]+)=([A-Za-z0-9._-]+)$/);
    if (!option) throw new Error(`"${text.trim()}": "${pair}" is not <optionId>=<value>`);
    if (option[1] in options) throw new Error(`"${text.trim()}" sets "${option[1]}" twice`);
    options[option[1]] = option[2] === "true" ? true : option[2] === "false" ? false : option[2];
  }
  return { providerInstanceId: match[1], model: match[2], options };
}

// The family is the first segment (`claude`, `gpt`, `grok`, ...) of the
// model ID's last `/` part, so a Claude model served by a Codex-driver pool
// still counts as Claude, and an OpenCode route prefix such as
// `openrouter/` decides nothing.
export const family = (model) => model.split("/").pop().split("-")[0];

// A panel's families among its concrete targets. An inherit entry does not
// count: one sheet serves every thread on the machine, so its family depends on
// the thread that dispatches.
export function panelFamilies(entries) {
  return new Set(entries.filter(Boolean).map((e) => family(e.model)));
}

// Every line but blank lines and `#` headings, as `{ line, key, value }`, with
// no key or value when the line is not exactly `<key>: <value>`. setup-pstack
// writes the sheet, so it holds no prose, and one strict rule leaves no shape a
// misspelled role line can slip through.
export function parseSheet(markdown) {
  return markdown
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .flatMap((line, i) => {
      if (line.trim() === "" || line.startsWith("#")) return [];
      const match = line.match(/^([a-z][a-z ,-]*[a-z]): (\S(?:.*\S)?)$/);
      return [{ line: i + 1, key: match?.[1], value: match?.[2] }];
    });
}

// Supported values for one catalog option. Accepts `values` lists of strings
// or booleans, legacy `options` lists of `{ id }`, `{ value }`, or plain
// values, and boolean-typed options.
function allowedValues(option) {
  if (option?.type === "boolean") return ["true", "false"];
  return (option?.values ?? option?.options ?? []).map((o) =>
    String(typeof o === "object" && o !== null ? (o.id ?? o.value ?? o) : o),
  );
}

// Catalog reasoning options: only recognized reasoning identifiers whose
// supported values overlap the reasoning rank. Any other option (even one
// with low/high values) is not reasoning.
function reasoningOptions(listed) {
  return (listed.options ?? []).filter(
    (o) => REASON_IDS.has(o?.id) && allowedValues(o).some((v) => REASON_RANK.includes(v)),
  );
}

function findProvider(catalog, providerInstanceId) {
  const providers = Array.isArray(catalog?.providers) ? catalog.providers : [];
  return providers.find((p) => p?.providerInstanceId === providerInstanceId);
}

function findModel(provider, model) {
  const models = Array.isArray(provider?.models) ? provider.models : [];
  return models.find((m) => m?.id === model);
}

function checkTarget({ providerInstanceId, model, options }, catalog) {
  if (!catalog) return { unavailable: [], optionProblems: [] };
  const at = `${providerInstanceId}/${model}`;
  const provider = findProvider(catalog, providerInstanceId);
  if (!provider) {
    return { unavailable: [`${at}: no provider instance "${providerInstanceId}" in this T3`], optionProblems: [] };
  }
  if (!provider.canRunChildTask || provider.canRunCrossProviderChildTask === false) {
    const why = (provider.constraints ?? []).join(" ");
    return {
      unavailable: [`${at}: "${providerInstanceId}" cannot run child tasks${why ? ` (${why})` : ""}`],
      optionProblems: [],
    };
  }
  const listed = findModel(provider, model);
  if (!listed) {
    return { unavailable: [`${at}: "${providerInstanceId}" does not list model "${model}"`], optionProblems: [] };
  }
  const known = listed.options ?? [];
  const optionProblems = [];
  for (const [id, value] of Object.entries(options)) {
    const option = known.find((o) => o?.id === id);
    const allowed = allowedValues(option);
    if (!option) optionProblems.push(`${at}: no option "${id}" (has ${known.map((o) => o?.id).join(", ") || "none"})`);
    else if (!allowed.includes(String(value))) optionProblems.push(`${at}: ${id}=${String(value)} is not one of ${allowed.join(", ")}`);
  }
  return { unavailable: [], optionProblems };
}

// Shared checks for one concrete entry: -fast slug ban, known ID, driver,
// reasoning cap, and Claude fastMode=false. Returns the KNOWN record or null.
function checkKnown(entry, catalog, problems) {
  const at = `${entry.providerInstanceId}/${entry.model}`;
  if (/-fast(\s|$)/.test(entry.model) || entry.model.endsWith("-fast")) {
    problems.push(`${at}: never use a -fast slug; use the base model with explicit options (Claude Opus needs fastMode=false)`);
    return null;
  }
  const known = KNOWN[entry.model];
  if (!known) {
    const fam = family(entry.model);
    if (fam === "grok") problems.push(`${at}: Grok is excluded from all roles and fallbacks`);
    else problems.push(`${at}: not an allowed model for this tier (use the tier's configured identities only)`);
    return null;
  }
  if (catalog) {
    const provider = findProvider(catalog, entry.providerInstanceId);
    if (provider && provider.driverKind !== known.driver) {
      const got = provider.driverKind ?? "missing";
      problems.push(
        `${at}: ${known.label} needs a provider instance with the ${known.driver} driver, not "${entry.providerInstanceId}" with driver "${got}"`,
      );
      return null;
    }
  }
  // Reasoning value: must be a supported level at or under xhigh, except the
  // Luna max fallback which must be exactly max.
  const reasonId = known.reasonOption;
  const have = entry.options[reasonId];
  if (known.fallbackOnly) {
    if (have === undefined || String(have) !== "max") {
      problems.push(`${at}: the Luna fallback needs ${reasonId}=max (the only general-xhigh-cap exception)`);
    }
  } else if (have !== undefined && OVER_CAP.has(String(have))) {
    problems.push(`${at}: ${reasonId}=${String(have)} exceeds the ordinary xhigh cap (Luna max fallback is the only exception)`);
  } else if (have !== undefined && !known.allowed.includes(String(have))) {
    problems.push(`${at}: ${reasonId}=${String(have)} is not a supported ${known.label} level (use ${known.allowed.join(", ")})`);
  }
  if (known.needsFastModeFalse) {
    const fast = entry.options.fastMode;
    if (fast !== false) {
      problems.push(
        `${at}: Claude Opus needs explicit fastMode=false (never fastMode=true and never a -fast slug)`,
      );
    }
  }
  return known;
}

// Role-policy problems for one concrete entry (inherit aliases never reach
// here). Model eligibility is checked before catalog dispatch. Catalog
// dispatch is checked separately by checkTarget. Without a catalog the exact
// model IDs and options are validated but the driver cannot be proven.
function checkRoleEntry(role, entry, catalog) {
  const at = `${entry.providerInstanceId}/${entry.model}`;
  const problems = [];
  const known = checkKnown(entry, catalog, problems);
  if (!known) return problems;
  const tier = role.tier;
  if (tier === "default" || tier === "ui-design") {
    if (entry.model !== "claude-opus-5-5") {
      problems.push(`${at}: ${tier} roles use claude-opus-5-5 only (effort low..xhigh, explicit fastMode=false)`);
    }
    return problems;
  }
  if (tier === "verification") {
    if (entry.model !== "opencode-go/muse-spark-1.3-contributor" || entry.options.variant !== "xhigh") {
      problems.push(`${at}: verification uses opencode-go/muse-spark-1.3-contributor variant=xhigh only`);
    }
    return problems;
  }
  if (tier === "worker") {
    const exact = WORKER_EXACT[entry.model];
    if (!exact) {
      problems.push(
        `${at}: worker roles use antigravity/gemini-4-neon thought_level=medium (or exact fallback codex/gpt-6-luna reasoningEffort=max or opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh) only`,
      );
    } else if (String(entry.options[exact.option]) !== exact.value) {
      problems.push(`${at}: worker ${known.label} requires exact ${exact.option}=${exact.value}`);
    }
    return problems;
  }
  if (tier === "execution-fallback") {
    if (entry.model !== "gpt-6-luna" && entry.model !== "opencode-go/muse-spark-1.3-contributor") {
      problems.push(
        `${at}: execution-fallback accepts codex/gpt-6-luna reasoningEffort=max then opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh in that order only`,
      );
    } else {
      const exact = WORKER_EXACT[entry.model];
      if (String(entry.options[exact.option]) !== exact.value) {
        problems.push(`${at}: execution-fallback ${known.label} requires exact ${exact.option}=${exact.value}`);
      }
    }
    return problems;
  }
  if (tier === "panel") {
    if (!["claude-opus-5-5", "gpt-6.1-sol", "gemini-4-neon"].includes(entry.model)) {
      problems.push(`${at}: panels accept claude-opus-5-5 (fastMode=false), gpt-6.1-sol, or gemini-4-neon only; Grok and other identities are rejected`);
    }
    return problems;
  }
  if (tier === "browser") {
    if (entry.model !== "gpt-6.1-terra") {
      problems.push(`${at}: browser roles use codex/gpt-6.1-terra reasoningEffort=medium by default (adjustable low..xhigh)`);
    }
    return problems;
  }
  if (tier === "browser-fallback") {
    if (entry.model !== "gemini-4-hydrogen" && entry.model !== "opencode-go/deepseek-v4.1-flash") {
      problems.push(`${at}: browser-fallback accepts gemini-4-hydrogen then opencode-go/deepseek-v4.1-flash in that order only`);
    }
    return problems;
  }
  problems.push(`${at}: unknown tier "${tier}"`);
  return problems;
}

// Problems for one role's entry texts, labeled for an explicit line or a tier
// default. Omitted roles run on their tier default, so defaults pass through
// exactly the same rules.
function checkRole(role, texts, catalog, label) {
  const problems = [];
  const report = (message) => problems.push(`${label}: ${message}`);
  if (role.tier === "coordinator") {
    if (texts.length !== 1 || texts[0].trim() !== "coordinator") {
      report("investigation uses coordinator, the current session model; do not select a delegated model");
    }
    return problems;
  }
  if (!LIST_TIERS.has(role.tier) && texts.length > 1) report("takes one entry, not a list");
  const entries = [];
  for (const text of texts) {
    try {
      entries.push(parseEntry(text));
    } catch (err) {
      report(err.message);
    }
  }
  if (entries.includes(null)) {
    report("inherit-parent/auto is rejected; entries must name an explicit target so routing stays explicit");
  }
  const targets = texts.map((t) => t.trim()).filter((t) => !INHERIT.includes(t));
  if (new Set(targets).size < targets.length) report("lists the same target twice");
  const concrete = entries.filter(Boolean);
  for (const entry of concrete) {
    for (const problem of checkRoleEntry(role, entry, catalog)) report(problem);
  }
  const isFallbackList = FALLBACK_LIST_TIERS.has(role.tier);
  const runnable = [];
  const unavailableProblems = [];
  for (const entry of concrete) {
    const { unavailable, optionProblems } = checkTarget(entry, catalog);
    for (const problem of optionProblems) report(problem);
    if (!isFallbackList) {
      for (const problem of unavailable) report(problem);
    } else {
      unavailableProblems.push(...unavailable);
    }
    if (!unavailable.length && !optionProblems.length) runnable.push(entry);
  }
  if (isFallbackList && !runnable.length) {
    for (const problem of unavailableProblems) report(problem);
  }
  if (role.tier === "panel") {
    if (!concrete.length) {
      report("a panel needs one or more explicit panel targets (inherit-parent/auto does not count)");
    } else if (!runnable.length) {
      report("a panel needs at least one dispatchable panel target");
    }
  }
  if (role.tier === "execution-fallback") {
    if (concrete.length !== 2) {
      report("execution-fallback needs the ordered pair: gpt-6-luna reasoningEffort=max then opencode-go/muse-spark-1.3-contributor variant=xhigh");
    } else {
      const [first, second] = concrete;
      if (first.model !== "gpt-6-luna" || second.model !== "opencode-go/muse-spark-1.3-contributor") {
        report("execution-fallback order is gpt-6-luna reasoningEffort=max then opencode-go/muse-spark-1.3-contributor variant=xhigh");
      }
      if (!runnable.length) report("execution-fallback needs at least one dispatchable fallback target");
    }
  }
  if (role.tier === "browser-fallback") {
    if (concrete.length !== 2) {
      report("browser-fallback needs the ordered pair: gemini-4-hydrogen then deepseek-v4.1-flash");
    } else {
      const [first, second] = concrete;
      if (first.model !== "gemini-4-hydrogen" || second.model !== "opencode-go/deepseek-v4.1-flash") {
        report("browser-fallback order is gemini-4-hydrogen then opencode-go/deepseek-v4.1-flash");
      }
      if (!runnable.length) report("browser-fallback needs at least one dispatchable fallback target");
    }
  }
  return problems;
}

// Problems with a parsed sheet, for the role vocabulary of models.json (each
// role with its `tier`, and the `alias` a released sheet may still use), its
// tier defaults, and an `orchestrator_capabilities` catalog. A role with no
// line runs on its tier's default, so that default must dispatch here too.
// With no catalog only the grammar and the known role policy are checked.
export function checkSheet(sheet, { roles, defaults, catalog }) {
  const problems = [];
  const byRole = new Map(roles.flatMap((r) => [[r.role, r], ...(r.alias ? [[r.alias, r]] : [])]));
  const seen = new Set();
  for (const { line, key, value } of sheet) {
    if (!key) {
      problems.push(`line ${line}: not a "<role>: <value>" line (lowercase role, one space after the colon, no indent or markup)`);
      continue;
    }
    const canonical = byRole.get(key)?.role ?? key;
    if (seen.has(canonical)) problems.push(`"${key}" appears twice; only one line may set it`);
    seen.add(canonical);
    if (key === "session hook") {
      if (!HOOK_VALUES.includes(value)) problems.push(`session hook: "${value}" is not on or off`);
      continue;
    }
    if (key === "default effort") {
      problems.push("default effort: T3 entries carry their own options; delete this line");
      continue;
    }
    const role = byRole.get(key);
    if (!role) {
      problems.push(`"${key}" is not a pstack role`);
      continue;
    }
    problems.push(...checkRole(role, value.split(","), catalog, key));
  }
  for (const role of roles.filter((r) => !seen.has(r.role))) {
    const texts = [defaults?.[role.tier] ?? []].flat().filter((t) => typeof t === "string");
    if (!texts.length) {
      problems.push(`${role.role} (no line, tier default): tier "${role.tier}" has no default entry`);
      continue;
    }
    problems.push(...checkRole(role, texts, catalog, `${role.role} (no line, tier default)`));
  }
  return problems;
}

function loadModels() {
  const url = new URL("../../../models.json", import.meta.url);
  let raw;
  try {
    raw = readFileSync(url, "utf8");
  } catch {
    console.error(`t3-sheet.mjs: cannot read models.json at ${url}`);
    process.exit(2);
  }
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    console.error(`t3-sheet.mjs: models.json is not valid JSON: ${err.message}`);
    process.exit(2);
  }
  const tiers = data?.tiers;
  const roles = data?.roles;
  const tierNames = tiers ? Object.keys(tiers) : [];
  const bad =
    !tiers || typeof tiers !== "object" || !roles || !Array.isArray(roles) || !roles.length
      ? "needs a tiers object and a nonempty roles array"
      : roles.find(
          (r) =>
            !r || typeof r.role !== "string" || typeof r.tier !== "string" || typeof r.skill !== "string" ||
            !tierNames.includes(r.tier) || (r.alias !== undefined && typeof r.alias !== "string") ||
            (typeof tiers[r.tier] !== "string" && !Array.isArray(tiers[r.tier])),
        )
        ? "every role needs string role/tier/skill, a known tier, an optional string alias, and a string or list tier default"
        : null;
  if (bad) {
    console.error(`t3-sheet.mjs: models.json ${bad}`);
    process.exit(2);
  }
  return data;
}

const invoked = process.argv[1] && existsSync(process.argv[1]) ? realpathSync(process.argv[1]) : null;
if (invoked === fileURLToPath(import.meta.url)) {
  const [sheetPath, catalogPath] = process.argv.slice(2);
  if (!sheetPath || process.argv.length > 4) {
    console.error("usage: t3-sheet.mjs <sheet.md> [<catalog.json>]");
    process.exit(2);
  }
  let sheetText;
  try {
    sheetText = readFileSync(sheetPath, "utf8");
  } catch {
    console.error(`t3-sheet.mjs: cannot read sheet "${sheetPath}"`);
    process.exit(2);
  }
  const { roles, tiers } = loadModels();
  let catalog = null;
  if (catalogPath) {
    let raw;
    try {
      raw = readFileSync(catalogPath, "utf8");
    } catch {
      console.error(`t3-sheet.mjs: cannot read catalog "${catalogPath}"`);
      process.exit(2);
    }
    try {
      catalog = JSON.parse(raw);
    } catch (err) {
      console.error(`t3-sheet.mjs: catalog "${catalogPath}" is not valid JSON: ${err.message}`);
      process.exit(2);
    }
    if (!catalog || !Array.isArray(catalog.providers)) {
      console.error(`t3-sheet.mjs: catalog "${catalogPath}" has no providers list`);
      process.exit(2);
    }
  }
  const problems = checkSheet(parseSheet(sheetText), { roles, defaults: tiers, catalog });
  for (const problem of problems) console.log(problem);
  if (problems.length) process.exit(1);
  console.log(
    catalog
      ? "ok: all role targets validate against this T3 catalog"
      : "ok: sheet syntax and role policy valid (live dispatch not checked without a catalog)",
  );
}
