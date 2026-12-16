import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  checkSheet,
  family,
  panelFamilies,
  parseEntry,
  parseSheet,
} from "../../skills/setup-pstack/scripts/t3-sheet.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CHECKER = path.resolve(HERE, "../../skills/setup-pstack/scripts/t3-sheet.mjs");
const REAL_MODELS = JSON.parse(readFileSync(path.resolve(HERE, "../../models.json"), "utf8"));

// Small role vocabulary mirroring the real models.json shape.
const ROLES = [
  { role: "investigation", tier: "coordinator", skill: "poteto-mode" },
  { role: "judgment and prose", tier: "default", skill: "poteto-mode" },
  { role: "hardest tasks", tier: "default", skill: "poteto-mode", alias: "strongest judgment" },
  { role: "arena runners", tier: "panel", skill: "arena" },
  { role: "ui design", tier: "ui-design", skill: "poteto-mode" },
  { role: "worker-public", tier: "worker-public", skill: "poteto-mode" },
  { role: "worker-private", tier: "worker-private", skill: "poteto-mode" },
];
const MUSE = "opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh";
const SUBQ = "opencode/opencode-go/subq-savant-1.4-free variant=max";
const EMBER = "opencode/opencode-go/muse-ember-1.1-free variant=max";
const HYDROGEN = "antigravity/gemini-4-hydrogen thought_level=medium";
const SONNET = "antigravity/claude-sonnet-5-5 thought_level=medium";
const LUNA = "codex/gpt-6-luna reasoningEffort=high";
const PUBLIC_LIST = [MUSE, SUBQ, EMBER];
const PRIVATE_LIST = [HYDROGEN, SONNET, LUNA];
const PUBLIC = PUBLIC_LIST.join(", ");
const PRIVATE = PRIVATE_LIST.join(", ");
const DEFAULTS = {
  coordinator: "coordinator",
  default: "claudeAgent/claude-opus-5-5 effort=medium fastMode=false",
  panel: [
    "claudeAgent/claude-opus-5-5 effort=medium fastMode=false",
    "codex/gpt-6.1-sol reasoningEffort=medium",
    "antigravity/gemini-4-neon thought_level=medium",
  ],
  "ui-design": "claudeAgent/claude-opus-5-5 effort=medium fastMode=false",
  "worker-public": PUBLIC_LIST,
  "worker-private": PRIVATE_LIST,
};

// Saved-snapshot-shaped catalog exercising every supported option form:
// values of strings, values of booleans, legacy options objects, boolean
// type, a model with no options key, and providers that cannot run tasks.
function testCatalog() {
  return {
    providers: [
      {
        providerInstanceId: "opencode", driverKind: "opencode",
        canRunChildTask: true, canRunCrossProviderChildTask: true,
        models: [
          { id: "opencode-go/muse-spark-1.3-contributor", options: [{ id: "variant", values: ["minimal", "low", "medium", "high", "xhigh"] }] },
          { id: "opencode-go/subq-savant-1.4-free", options: [{ id: "variant", values: ["low", "high", "max"] }] },
          { id: "opencode-go/muse-ember-1.1-free", options: [{ id: "variant", values: ["minimal", "low", "medium", "high", "xhigh", "max"] }] },
          { id: "opencode-go/deepseek-v4.1-flash", options: [{ id: "variant", values: ["low", "high", "max"] }] },
          { id: "opencode-go/beam-free", options: [{ id: "variant", values: ["low", "medium", "high", "xhigh", "max"] }] },
          { id: "opencode-go/muse-spark-1.2-contributor", options: [{ id: "variant", values: ["low", "medium", "high", "xhigh"] }] },
          { id: "opencode-go/gpt-6-luna", options: [{ id: "variant", values: ["none", "low", "medium", "high", "xhigh", "max"] }] },
          { id: "opencode/big-pickle" },
        ],
      },
      {
        providerInstanceId: "claudeAgent", driverKind: "claudeAgent",
        canRunChildTask: true, canRunCrossProviderChildTask: true,
        models: [
          {
            id: "claude-opus-5-5",
            options: [
              { id: "effort", values: ["low", "medium", "high", "xhigh", "max", "ultrathink"] },
              { id: "fastMode", values: [false, true] },
              { id: "legacy", options: [{ id: "a" }, { value: "b" }, "c"] },
              { id: "flag", type: "boolean" },
            ],
          },
        ],
      },
      {
        providerInstanceId: "codex", driverKind: "codex",
        canRunChildTask: true, canRunCrossProviderChildTask: true,
        models: [
          {
            id: "gpt-6.1-sol",
            options: [
              { id: "reasoningEffort", values: ["low", "medium", "high", "xhigh", "max", "ultra"] },
              { id: "legacy", options: [{ id: "a" }, { value: "b" }, "c"] },
              { id: "flag", type: "boolean" },
            ],
          },
          {
            id: "gpt-6.1-terra",
            options: [
              { id: "reasoningEffort", values: ["low", "medium", "high", "xhigh", "max", "ultra"] },
            ],
          },
          {
            id: "gpt-6-luna",
            options: [
              { id: "reasoningEffort", values: ["low", "medium", "high", "xhigh", "max"] },
              { id: "serviceTier", values: ["default", "priority"] },
            ],
          },
        ],
      },
      {
        providerInstanceId: "antigravity", driverKind: "antigravity",
        canRunChildTask: true, canRunCrossProviderChildTask: true,
        models: [
          { id: "gemini-4-neon", options: [{ id: "thought_level", values: ["low", "medium", "high", "xhigh"] }] },
          { id: "gemini-4-hydrogen", options: [{ id: "thought_level", values: ["low", "medium", "high", "xhigh"] }] },
          { id: "claude-sonnet-5-5", options: [{ id: "thought_level", values: ["low", "medium", "high"] }] },
        ],
      },
      {
        providerInstanceId: "grok", driverKind: "grok",
        canRunChildTask: true, canRunCrossProviderChildTask: true,
        models: [
          { id: "grok-4.7", options: [{ id: "reasoningEffort", values: ["xhigh", "high", "medium", "low"] }] },
        ],
      },
      {
        providerInstanceId: "cursor", driverKind: "cursor",
        canRunChildTask: false, canRunCrossProviderChildTask: false, models: [],
      },
      {
        providerInstanceId: "pi", driverKind: "pi",
        canRunChildTask: true, canRunCrossProviderChildTask: false,
        constraints: ["needs pairing"],
        models: [{ id: "default", options: [] }],
      },
    ],
  };
}

const CLAUDE = "claudeAgent/claude-opus-5-5 effort=medium fastMode=false";
const PANEL_POOL = [
  "claudeAgent/claude-opus-5-5 effort=medium fastMode=false",
  "codex/gpt-6.1-sol reasoningEffort=medium",
  "antigravity/gemini-4-neon thought_level=medium",
].join(", ");

const VALID_SHEET = [
  "investigation: coordinator",
  "judgment and prose: " + CLAUDE,
  "hardest tasks: " + CLAUDE,
  "arena runners: " + PANEL_POOL,
  "ui design: " + CLAUDE,
  "worker-public: " + PUBLIC,
  "worker-private: " + PRIVATE,
  "session hook: on",
].join("\n");

function check(text, { roles = ROLES, defaults = DEFAULTS, catalog = testCatalog() } = {}) {
  return checkSheet(parseSheet(text), { roles, defaults, catalog });
}

describe("sheet grammar", () => {
  it("accepts a valid sheet against the catalog", () => {
    assert.deepEqual(check(VALID_SHEET), []);
  });

  it("splits targets at the first slash for nested model IDs", () => {
    const entry = parseEntry("opencode/opencode-go/muse-spark-1.3-contributor variant=xhigh");
    assert.equal(entry.providerInstanceId, "opencode");
    assert.equal(entry.model, "opencode-go/muse-spark-1.3-contributor");
    assert.deepEqual({ ...entry.options }, { variant: "xhigh" });
  });

  it("rejects malformed entries and duplicate options", () => {
    assert.throws(() => parseEntry("no-slash-here"), /providerInstanceId/);
    assert.throws(() => parseEntry("opencode/m effort=low effort=high"), /twice/);
    assert.throws(() => parseEntry("auto effort=low"), /takes no options/);
    assert.equal(parseEntry("auto"), null);
    assert.equal(parseEntry("inherit-parent"), null);
  });

  it("rejects non role lines, unknown roles, and legacy keys", () => {
    assert.match(check("Not a role line")[0], /not a "<role>/);
    assert.match(check("nope: opencode/opencode-go/beam-free variant=max")[0], /not a pstack role/);
    assert.match(check("default effort: medium")[0], /delete this line/);
  });

  it("rejects duplicate roles, including via alias", () => {
    const twice = check("judgment and prose: " + CLAUDE + "\njudgment and prose: " + CLAUDE);
    assert.match(twice.join("\n"), /appears twice/);
    const aliased = check("hardest tasks: " + CLAUDE + "\nstrongest judgment: " + CLAUDE);
    assert.match(aliased.join("\n"), /appears twice/);
  });

  it("accepts the strongest judgment alias for the hardest tasks role", () => {
    assert.deepEqual(check("strongest judgment: " + CLAUDE), []);
  });

  it("controls the session hook with on/off and rejects other values", () => {
    assert.deepEqual(check("session hook: on"), []);
    assert.deepEqual(check("session hook: off"), []);
    assert.match(check("session hook: sometimes")[0], /not on or off/);
  });

  it("rejects comma lists on single-entry tiers and duplicate panel targets", () => {
    assert.match(
      check("judgment and prose: " + CLAUDE + ", codex/gpt-6.1-sol reasoningEffort=medium").join("\n"),
      /one entry, not a list/,
    );
    const dup = "codex/gpt-6.1-sol reasoningEffort=medium, codex/gpt-6.1-sol reasoningEffort=medium";
    assert.match(check("arena runners: " + dup).join("\n"), /same target twice/);
  });
});

describe("catalog option shapes", () => {
  const coord = (entry) => check(`judgment and prose: ${entry}`);
  const uiCoord = (entry) => check(`ui design: ${entry}`);

  it("accepts supported values and boolean-typed options", () => {
    assert.deepEqual(coord(CLAUDE + " flag=true"), []);
    assert.deepEqual(uiCoord(CLAUDE + " flag=true"), []);
    assert.deepEqual(check("arena runners: codex/gpt-6.1-sol reasoningEffort=high flag=true"), []);
  });

  it("accepts legacy options shapes and scalar booleans as booleans", () => {
    const entry = parseEntry("claudeAgent/claude-opus-5-5 effort=medium fastMode=false");
    assert.equal(entry.options.fastMode, false);
    assert.deepEqual(coord(CLAUDE + " legacy=a"), []);
    assert.deepEqual(coord(CLAUDE + " legacy=b"), []);
    assert.deepEqual(coord(CLAUDE + " legacy=c"), []);
  });

  it("rejects unknown options, unsupported values, and bad booleans", () => {
    assert.match(coord("claudeAgent/claude-opus-5-5 effort=medium fastMode=false nope=1").join("\n"), /no option/);
    assert.match(coord("claudeAgent/claude-opus-5-5 effort=ultra fastMode=false").join("\n"), /not one of|not a supported|exceeds/);
    assert.match(coord("claudeAgent/claude-opus-5-5 effort=medium fastMode=yes").join("\n"), /not one of/);
    assert.match(coord(CLAUDE + " legacy=z").join("\n"), /not one of/);
  });

  it("fails missing providers, models, and providers that cannot run tasks", () => {
    assert.match(coord("missing/claude-opus-5-5 effort=medium fastMode=false").join("\n"), /no provider instance/);
    assert.match(coord("claudeAgent/nope-9 effort=medium fastMode=false").join("\n"), /does not list model/);
    assert.match(check("judgment and prose: cursor/default").join("\n"), /cannot run child tasks/);
    assert.match(check("judgment and prose: pi/default").join("\n"), /cannot run child tasks/);
  });
});

describe("role policy", () => {
  it("keeps explanation investigator roles on Claude while general investigation uses coordinator", () => {
    const byRole = new Map(REAL_MODELS.roles.map((role) => [role.role, role]));
    for (const name of ["how explorer", "why investigators"]) {
      assert.equal(byRole.get(name)?.tier, "default", `${name} must use default tier`);
    }
    assert.equal(REAL_MODELS.roles.filter((role) => role.tier === "coordinator").length, 1);
    assert.equal(REAL_MODELS.tiers.coordinator, "coordinator");
    for (const name of ["how explorer", "why investigators"]) {
      const options = { roles: [byRole.get(name)], defaults: REAL_MODELS.tiers, catalog: testCatalog() };
      assert.deepEqual(check("", options), []);
      assert.deepEqual(check(`${name}: ${CLAUDE}`, options), []);
      assert.match(check(`${name}: coordinator`, options).join("\n"), /providerInstanceId/);
    }
    assert.match(check("worker-public: coordinator").join("\n"), /providerInstanceId/);
  });

  it("uses Claude general defaults with explicit fastMode=false", () => {
    assert.deepEqual(check(`judgment and prose: ${CLAUDE}`), []);
    assert.deepEqual(check(`ui design: ${CLAUDE}`), []);
    assert.deepEqual(check(`hardest tasks: ${CLAUDE}`), []);
  });

  it("supports ordinary difficulty adjustments up to xhigh, rejecting max/ultra/ultrathink", () => {
    for (const level of ["low", "medium", "high", "xhigh"]) {
      assert.deepEqual(check(`judgment and prose: claudeAgent/claude-opus-5-5 effort=${level} fastMode=false`), []);
      assert.deepEqual(check(`arena runners: codex/gpt-6.1-sol reasoningEffort=${level}`), []);
    }
    for (const bad of ["max", "ultra", "ultrathink"]) {
      assert.match(check(`judgment and prose: claudeAgent/claude-opus-5-5 effort=${bad} fastMode=false`).join("\n"), /exceeds|not a supported|not one of/);
      assert.match(check(`arena runners: codex/gpt-6.1-sol reasoningEffort=${bad}`).join("\n"), /exceeds|not one of/);
    }
    assert.deepEqual(check("arena runners: antigravity/gemini-4-neon thought_level=high"), []);
  });

  it("requires Claude Opus fastMode=false and rejects fast slugs", () => {
    assert.match(check("judgment and prose: claudeAgent/claude-opus-5-5 effort=medium").join("\n"), /explicit fastMode=false/);
    assert.match(check("judgment and prose: claudeAgent/claude-opus-5-5 effort=medium fastMode=true").join("\n"), /explicit fastMode=false/);
    assert.match(check("judgment and prose: claudeAgent/claude-opus-5-5-fast effort=medium fastMode=false").join("\n"), /-fast slug|does not list model/);
    assert.match(check("ui design: claudeAgent/claude-opus-5-5 effort=medium").join("\n"), /explicit fastMode=false/);
    assert.match(check("arena runners: claudeAgent/claude-opus-5-5 effort=medium, codex/gpt-6.1-sol reasoningEffort=medium").join("\n"), /explicit fastMode=false/);
  });

  it("rejects inherit aliases on every tier; explicit targets enforce routing", () => {
    for (const role of ["judgment and prose", "ui design"]) {
      for (const entry of ["inherit-parent", "auto"]) {
        assert.match(check(`${role}: ${entry}`).join("\n"), /rejected.*explicit target/);
      }
    }
    assert.match(check(`worker-public: auto, ${SUBQ}, ${EMBER}`).join("\n"), /rejected.*explicit target/);
    assert.match(check(`worker-private: auto, ${SONNET}, ${LUNA}`).join("\n"), /rejected.*explicit target/);
    assert.match(check("arena runners: auto").join("\n"), /rejected.*explicit target|one or more explicit/);
  });

  it("rejects Grok and wrong requested identities on general and panel roles", () => {
    assert.match(check("judgment and prose: grok/grok-4.7 reasoningEffort=high").join("\n"), /Grok is excluded/);
    assert.match(check("judgment and prose: codex/gpt-6.1-sol reasoningEffort=medium").join("\n"), /claude-opus-5-5 only/);
    assert.match(check("ui design: codex/gpt-6.1-sol reasoningEffort=medium").join("\n"), /claude-opus-5-5 only/);
    assert.match(check("arena runners: grok/grok-4.7 reasoningEffort=high").join("\n"), /Grok is excluded/);
    assert.match(check("arena runners: codex/gpt-6.1-terra reasoningEffort=medium").join("\n"), /not an allowed model|panels accept/);
    assert.match(check("arena runners: opencode/opencode-go/beam-free variant=max").join("\n"), /not an allowed model|panels accept/);
  });

  it("accepts heterogeneous panels as independent reviews", () => {
    assert.deepEqual(check("arena runners: " + PANEL_POOL), []);
    assert.deepEqual(check("arena runners: codex/gpt-6.1-sol reasoningEffort=medium"), []);
    assert.deepEqual(check("arena runners: claudeAgent/claude-opus-5-5 effort=high fastMode=false, antigravity/gemini-4-neon thought_level=high"), []);
    assert.match(check("arena runners: auto").join("\n"), /rejected|one or more explicit/);
  });

  it("accepts exactly the ordered worker-public pool", () => {
    assert.deepEqual(check(`worker-public: ${PUBLIC}`), []);
    assert.match(check(`worker-public: ${MUSE}`).join("\n"), /full ordered list/);
    assert.match(check(`worker-public: ${MUSE}, ${SUBQ}`).join("\n"), /full ordered list/);
    assert.match(check(`worker-public: ${SUBQ}, ${MUSE}, ${EMBER}`).join("\n"), /order is/);
    assert.match(check(`worker-public: ${MUSE}, ${MUSE}, ${EMBER}`).join("\n"), /same target twice|order is/);
    assert.match(check(`worker-public: opencode/opencode-go/muse-spark-1.3-contributor variant=high, ${SUBQ}, ${EMBER}`).join("\n"), /exact variant=xhigh/);
    assert.match(check(`worker-public: ${MUSE}, opencode/opencode-go/subq-savant-1.4-free variant=high, ${EMBER}`).join("\n"), /exact variant=max/);
    assert.match(check(`worker-public: ${MUSE}, ${SUBQ}, opencode/opencode-go/muse-ember-1.1-free`).join("\n"), /exact variant=max/);
    assert.match(check(`worker-public: ${MUSE}, ${SUBQ}, ${HYDROGEN}`).join("\n"), /worker-public accepts/);
    assert.match(check(`worker-public: ${MUSE}, ${SUBQ}, grok/grok-4.7 reasoningEffort=high`).join("\n"), /Grok is excluded/);
  });

  it("accepts exactly the ordered worker-private pool", () => {
    assert.deepEqual(check(`worker-private: ${PRIVATE}`), []);
    assert.match(check(`worker-private: ${HYDROGEN}`).join("\n"), /full ordered list/);
    assert.match(check(`worker-private: ${LUNA}, ${SONNET}, ${HYDROGEN}`).join("\n"), /order is/);
    assert.match(check(`worker-private: antigravity/gemini-4-hydrogen thought_level=high, ${SONNET}, ${LUNA}`).join("\n"), /exact thought_level=medium/);
    assert.match(check(`worker-private: ${HYDROGEN}, ${SONNET}, codex/gpt-6-luna reasoningEffort=max`).join("\n"), /exact reasoningEffort=high/);
    assert.match(check(`worker-private: ${HYDROGEN}, claudeAgent/claude-opus-5-5 effort=medium fastMode=false, ${LUNA}`).join("\n"), /worker-private accepts/);
    assert.match(check(`worker-private: ${MUSE}, ${SONNET}, ${LUNA}`).join("\n"), /worker-private accepts/);
  });

  it("allows unavailable pool entries only when at least one target dispatches", () => {
    const publicOnly = { roles: [ROLES.find((r) => r.role === "worker-public")], defaults: DEFAULTS };
    const opencodeDisabled = testCatalog();
    opencodeDisabled.providers.find((p) => p.providerInstanceId === "opencode").canRunChildTask = false;
    assert.match(check(`worker-public: ${PUBLIC}`, { catalog: opencodeDisabled, ...publicOnly }).join("\n"), /at least one dispatchable target/);
    const subqMissing = testCatalog();
    const opencode = subqMissing.providers.find((p) => p.providerInstanceId === "opencode");
    opencode.models = opencode.models.filter((m) => m.id !== "opencode-go/subq-savant-1.4-free");
    assert.deepEqual(check(`worker-public: ${PUBLIC}`, { catalog: subqMissing, ...publicOnly }), []);

    const privateOnly = { roles: [ROLES.find((r) => r.role === "worker-private")], defaults: DEFAULTS };
    const agDisabled = testCatalog();
    agDisabled.providers.find((p) => p.providerInstanceId === "antigravity").canRunChildTask = false;
    assert.deepEqual(check(`worker-private: ${PRIVATE}`, { catalog: agDisabled, ...privateOnly }), []);
    agDisabled.providers.find((p) => p.providerInstanceId === "codex").canRunChildTask = false;
    assert.match(check(`worker-private: ${PRIVATE}`, { catalog: agDisabled, ...privateOnly }).join("\n"), /at least one dispatchable target/);
  });

  it("accepts renamed driver instances and rejects wrong or missing drivers", () => {
    const privateOnly = { roles: [ROLES.find((r) => r.role === "worker-private")], defaults: DEFAULTS };
    const renamed = {
      providers: [
        {
          providerInstanceId: "ag-local", driverKind: "antigravity",
          canRunChildTask: true, canRunCrossProviderChildTask: true,
          models: [
            { id: "gemini-4-hydrogen", options: [{ id: "thought_level", values: ["low", "medium", "high", "xhigh"] }] },
            { id: "claude-sonnet-5-5", options: [{ id: "thought_level", values: ["low", "medium", "high"] }] },
          ],
        },
        {
          providerInstanceId: "codex-alt", driverKind: "codex",
          canRunChildTask: true, canRunCrossProviderChildTask: true,
          models: [{ id: "gpt-6-luna", options: [{ id: "reasoningEffort", values: ["low", "medium", "high", "xhigh", "max"] }] }],
        },
      ],
    };
    assert.deepEqual(
      check("worker-private: ag-local/gemini-4-hydrogen thought_level=medium, ag-local/claude-sonnet-5-5 thought_level=medium, codex-alt/gpt-6-luna reasoningEffort=high", { catalog: renamed, ...privateOnly }),
      [],
    );
    // Claude Sonnet routed through the Claude driver is not the configured Antigravity seat.
    const sonnetOnClaude = testCatalog();
    sonnetOnClaude.providers.find((p) => p.providerInstanceId === "claudeAgent").models.push({ id: "claude-sonnet-5-5", options: [{ id: "effort", values: ["low", "medium", "high"] }] });
    assert.match(
      check(`worker-private: ${HYDROGEN}, claudeAgent/claude-sonnet-5-5 thought_level=medium, ${LUNA}`, { catalog: sonnetOnClaude, ...privateOnly }).join("\n"),
      /antigravity driver/,
    );
    const noDriver = {
      providers: [{
        providerInstanceId: "antigravity", canRunChildTask: true, canRunCrossProviderChildTask: true,
        models: [{ id: "gemini-4-hydrogen", options: [{ id: "thought_level", values: ["medium"] }] }],
      }],
    };
    assert.match(check(`worker-private: ${PRIVATE}`, { catalog: noDriver, ...privateOnly }).join("\n"), /antigravity driver/);
  });

  it("enforces exact pool targets without a catalog", () => {
    const noCatalog = { catalog: null };
    assert.deepEqual(check(`worker-public: ${PUBLIC}`, noCatalog), []);
    assert.deepEqual(check(`worker-private: ${PRIVATE}`, noCatalog), []);
    assert.match(check(`worker-public: ${MUSE}, opencode/opencode-go/subq-savant-1.4-free variant=low, ${EMBER}`, noCatalog).join("\n"), /exact variant=max/);
    assert.match(check(`worker-private: ${HYDROGEN}, ${SONNET}, codex/gpt-6-luna reasoningEffort=max`, noCatalog).join("\n"), /exact reasoningEffort=high/);
    for (const entry of [
      "opencode/opencode-go/beam-free variant=max",
      "opencode/opencode-go/muse-spark-1.2-contributor variant=xhigh",
      "antigravity/gemini-4-neon thought_level=medium",
    ]) {
      assert.match(check(`worker-public: ${MUSE}, ${SUBQ}, ${entry}`, noCatalog).join("\n"), /not an allowed model|worker-public accepts/);
    }
  });

  it("does not force non-reasoning options with low/high values", () => {
    const panelOnly = { roles: [ROLES.find((r) => r.role === "arena runners")], defaults: DEFAULTS };
    const catalog = {
      providers: [
        {
          providerInstanceId: "antigravity", driverKind: "antigravity",
          canRunChildTask: true, canRunCrossProviderChildTask: true,
          models: [
            {
              id: "gemini-4-neon",
              options: [
                { id: "thought_level", values: ["low", "medium", "high", "xhigh"] },
                { id: "speed", values: ["low", "high"] },
              ],
            },
          ],
        },
      ],
    };
    assert.deepEqual(
      check("arena runners: antigravity/gemini-4-neon thought_level=medium speed=low", { catalog, ...panelOnly }),
      [],
    );
  });

  it("recognizes thought_level as reasoning", () => {
    assert.deepEqual(check("arena runners: antigravity/gemini-4-neon thought_level=medium"), []);
    assert.deepEqual(check("arena runners: antigravity/gemini-4-neon thought_level=high"), []);
    assert.match(check("arena runners: antigravity/gemini-4-neon thought_level=max").join("\n"), /not one of/);
  });

  it("validates omitted roles against the same rules as explicit entries", () => {
    assert.deepEqual(check(""), []);
    const bad = check("", { defaults: { ...DEFAULTS, "worker-public": ["grok/grok-4.7 reasoningEffort=high"] } });
    assert.match(bad.join("\n"), /no line, tier default/);
    const missing = check("", { defaults: { default: DEFAULTS.default } });
    assert.match(missing.join("\n"), /has no default entry/);
  });

  it("enforces known caps without a catalog", () => {
    const noCatalog = { catalog: null };
    assert.deepEqual(check(`worker-public: ${PUBLIC}`, noCatalog), []);
    assert.match(check("judgment and prose: claudeAgent/claude-opus-5-5 effort=max fastMode=false", noCatalog).join("\n"), /exceeds/);
    assert.match(check("arena runners: antigravity/gemini-4-neon thought_level=max", noCatalog).join("\n"), /exceeds/);
    assert.match(check(`worker-public: ${MUSE}, ${SUBQ}, opencode/some-random-model variant=max`, noCatalog).join("\n"), /not an allowed model/);
    assert.match(check("judgment and prose: grok/grok-4.7 reasoningEffort=high", noCatalog).join("\n"), /Grok is excluded/);
    assert.match(check("judgment and prose: codex/gpt-6.1-sol reasoningEffort=medium", noCatalog).join("\n"), /claude-opus-5-5 only/);
    assert.match(check("ui design: codex/gpt-6.1-sol reasoningEffort=medium", noCatalog).join("\n"), /claude-opus-5-5 only/);
    assert.match(check("judgment and prose: auto", noCatalog).join("\n"), /rejected/);
    assert.match(check("mystery: auto", noCatalog).join("\n"), /not a pstack role/);
  });
});

describe("family helpers", () => {
  it("classifies families by final model segment", () => {
    assert.equal(family("claude-opus-5-5"), "claude");
    assert.equal(family("gpt-6.1-sol"), "gpt");
    assert.equal(family("grok-4.7"), "grok");
    assert.equal(family("opencode-go/muse-spark-1.3-contributor"), "muse");
    assert.equal(family("openrouter/some/gpt-6.1-sol"), "gpt");
  });

  it("ignores inherit entries in panel families", () => {
    const families = panelFamilies([null, { providerInstanceId: "codex", model: "gpt-6.1-sol", options: {} }]);
    assert.deepEqual([...families], ["gpt"]);
  });
});

describe("real models.json vocabulary", () => {
  it("has tiers with role/tier/skill entries and optional aliases", () => {
    assert.ok(REAL_MODELS.tiers.default && REAL_MODELS.tiers.panel && REAL_MODELS.tiers["ui-design"]);
    assert.ok(REAL_MODELS.tiers["worker-public"] && REAL_MODELS.tiers["worker-private"]);
    for (const role of REAL_MODELS.roles) {
      assert.equal(typeof role.role, "string");
      assert.equal(typeof role.tier, "string");
      assert.equal(typeof role.skill, "string");
    }
  });

  it("owns the ordered worker-public and worker-private pools", () => {
    const byRole = new Map(REAL_MODELS.roles.map((r) => [r.role, r]));
    assert.equal(byRole.get("worker-public").tier, "worker-public");
    assert.equal(byRole.get("worker-private").tier, "worker-private");
    assert.deepEqual(REAL_MODELS.tiers["worker-public"], PUBLIC_LIST);
    assert.deepEqual(REAL_MODELS.tiers["worker-private"], PRIVATE_LIST);
    for (const old of ["feature, refactoring", "bug-fix", "perf-issue", "hillclimb", "swarm workers", "verification", "execution fallback", "browser and computer", "browser and computer fallbacks"]) {
      assert.equal(byRole.has(old), false, old);
    }
  });

  it("passes an empty sheet on defaults", () => {
    const catalog = testCatalog();
    const empty = checkSheet(parseSheet("session hook: on"), {
      roles: REAL_MODELS.roles, defaults: REAL_MODELS.tiers, catalog,
    });
    assert.deepEqual(empty, []);
  });

  it("passes the live shared sheet shape", () => {
    const catalog = testCatalog();
    const lines = [
      "investigation: coordinator",
      "judgment and prose: " + CLAUDE,
      "arena runners: " + PANEL_POOL,
      "ui design: " + CLAUDE,
      "worker-public: " + PUBLIC,
      "worker-private: " + PRIVATE,
      "session hook: on",
    ].join("\n");
    const omitted = checkSheet(parseSheet(lines), {
      roles: REAL_MODELS.roles, defaults: REAL_MODELS.tiers, catalog,
    });
    assert.deepEqual(omitted, []);
  });
});

describe("checker CLI", () => {
  function runCli(args, { stdout = "pipe" } = {}) {
    try {
      const out = execFileSync(process.execPath, [CHECKER, ...args], { encoding: "utf8", stdio: [stdout === "pipe" ? "ignore" : stdout, "pipe", "pipe"] });
      return { exit: 0, stdout: out, stderr: "" };
    } catch (err) {
      return { exit: err.status, stdout: err.stdout?.toString() ?? "", stderr: err.stderr?.toString() ?? "" };
    }
  }

  it("exits 2 on bad invocation or malformed inputs", () => {
    assert.equal(runCli([]).exit, 2);
    const dir = mkdtempSync(path.join(tmpdir(), "t3-sheet-"));
    const missing = runCli([path.join(dir, "nope.md"), path.join(dir, "nope.json")]);
    assert.equal(missing.exit, 2);
    assert.match(missing.stderr, /cannot read sheet/);
    const sheet = path.join(dir, "sheet.md");
    writeFileSync(sheet, "session hook: on\n");
    const badCatalog = path.join(dir, "catalog.json");
    writeFileSync(badCatalog, "{nope");
    const malformed = runCli([sheet, badCatalog]);
    assert.equal(malformed.exit, 2);
    assert.match(malformed.stderr, /not valid JSON/);
  });

  it("checks a sheet against a catalog file with exit 1/0", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "t3-sheet-"));
    const catalog = path.join(dir, "catalog.json");
    writeFileSync(catalog, JSON.stringify(testCatalog()));
    const bad = path.join(dir, "bad.md");
    writeFileSync(bad, "judgment and prose: grok/grok-4.7 reasoningEffort=high\n");
    const failed = runCli([bad, catalog]);
    assert.equal(failed.exit, 1);
    assert.match(failed.stdout, /Grok is excluded/);
    const good = path.join(dir, "good.md");
    writeFileSync(good, `${VALID_SHEET}\n`);
    const passed = runCli([good, catalog]);
    assert.equal(passed.exit, 0);
    assert.match(passed.stdout, /all role targets validate against this T3 catalog/);
  });

  it("supports no-catalog mode without claiming dispatch validation", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "t3-sheet-"));
    const good = path.join(dir, "good.md");
    writeFileSync(good, `worker-public: ${PUBLIC}\nsession hook: on\n`);
    const passed = runCli([good]);
    assert.equal(passed.exit, 0);
    assert.match(passed.stdout, /without a catalog/);
    assert.doesNotMatch(passed.stdout, /dispatches/);
    const bad = path.join(dir, "bad.md");
    writeFileSync(bad, `worker-private: ${HYDROGEN}, ${SONNET}, codex/gpt-6-luna reasoningEffort=low\n`);
    assert.equal(runCli([bad]).exit, 1);
  });
});


describe("current coordinator investigation", () => {
  const role = REAL_MODELS.roles.find((item) => item.role === "investigation");
  const options = { roles: [role], defaults: REAL_MODELS.tiers, catalog: { providers: [] } };
  it("uses the current session without a delegated provider", () => {
    assert.equal(role.tier, "coordinator");
    assert.deepEqual(check("investigation: coordinator", options), []);
    assert.deepEqual(check("", options), []);
  });
  it("rejects fixed models and leaves other investigation roles delegated", () => {
    assert.ok(check("investigation: claudeAgent/claude-opus-5-5 effort=medium fastMode=false", options).length);
    assert.ok(check("investigation: coordinator, coordinator", options).length);
    for (const name of ["how explorer", "how explainer", "why investigators"]) {
      assert.equal(REAL_MODELS.roles.find((item) => item.role === name).tier, "default");
    }
  });
});
