// Work OS check. Run before every save, from the workspace folder:  node check.mjs
// With no argument it checks the whole workspace: site/data.json, site/dashboard.json, site/components/*.js,
// state.json and workflow.json, and that private files are not inside site/.
// With a folder argument (node check.mjs site/examples/sales) it checks only that dashboard folder.
// Exits with code 1 if anything is wrong. No packages needed.
// If you cannot run Node, apply every rule in this file yourself, in order.
import { readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const repoMode = !process.argv[2];
const dir = process.argv[2] || "site";
const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const STATUS = ["on_track", "at_risk", "late", "done"];
const STEP = ["not_started", "in_progress", "done"];
const COMPONENTS = ["groupFilter", "tiles", "groupHealth", "pipeline", "calendar", "schedule", "attention", "itemTable", "waiting", "mail", "activity", "tasks", "agenda", "levels", "goals", "habits", "practice"];
const TILES = ["openItems", "onTrackPct", "stepsBehind", "waiting", "needsReply", "unread", "nextKeyDate", "doneItems"];
const FORBIDDEN = [
  [/https?:\/\//i, "a web address"], [/\bfetch\s*\(/, "fetch()"], [/XMLHttpRequest/, "XMLHttpRequest"], [/\beval\s*\(/, "eval()"],
  [/new\s+Function/, "new Function"], [/document\.cookie/, "cookies"], [/localStorage|sessionStorage|indexedDB/, "browser storage"],
  [/window\.open/, "window.open"], [/<script/i, "a script tag"], [/\bimport\s*\(/, "import()"], [/#[0-9a-fA-F]{6}\b/, "a hex colour"],
  [/\brgba?\(|\bhsla?\(/, "a colour function"], [/font-family/i, "a font"], [/!important/, "!important"],
  [/style\s*=\s*["'][^"']*(color|background|font)/i, "inline colour or font styles"]
];

function load(name) {
  const p = join(dir, name);
  if (!existsSync(p)) return null;
  try { return JSON.parse(readFileSync(p, "utf8").replace(/^\uFEFF/, "")); }
  catch (e) { err(`${name} is not valid JSON: ${e.message}`); return undefined; }
}
const isDate = (v) => typeof v === "string" && DATE.test(v) && !isNaN(Date.parse(v));
const optDate = (v, where) => { if (v != null && !isDate(v)) err(`${where}: "${v}" is not a date like 2026-11-27`); };

// data.json
const D = load("data.json");
if (D === null) err("data.json is missing");
if (D) {
  if (D.schema !== 3) err("data.json: schema must be 3");
  if (!D.updatedAt || isNaN(Date.parse(D.updatedAt))) err("data.json: updatedAt must be a date and time, for example 2026-11-27T09:40:00+01:00");
  if (!Array.isArray(D.items)) err("data.json: items must be a list");
  const ids = new Set(), groups = new Set((D.groups || []).map((g) => g.id)), stages = D.stages || [];
  (D.items || []).forEach((o, i) => {
    const w = `items[${i}]${o.id ? " " + o.id : ""}`;
    if (!o.id) err(`${w}: id is missing`);
    if (ids.has(o.id)) err(`${w}: id is used twice`);
    ids.add(o.id);
    if (!o.title) err(`${w}: title is missing`);
    if (!STATUS.includes(o.status)) err(`${w}: status must be one of ${STATUS.join(", ")}`);
    if (o.group != null && groups.size && !groups.has(o.group)) err(`${w}: group "${o.group}" is not in groups`);
    if (o.stage && stages.length && !stages.includes(o.stage)) err(`${w}: stage "${o.stage}" is not in stages`);
    optDate(o.keyDate, w + " keyDate");
  });
  const known = (id) => id == null || ids.has(id);
  (D.chains || []).forEach((c, i) => {
    const w = `chains[${i}] ${c.item || ""}`;
    if (!known(c.item)) err(`${w}: item "${c.item}" is not in items`);
    if (!Array.isArray(c.steps) || !c.steps.length) err(`${w}: needs at least one step`);
    (c.steps || []).forEach((s, j) => {
      const ws = `${w} step ${j + 1} "${s.step || ""}"`;
      ["start", "planned"].forEach((f) => { if (!isDate(s[f])) err(`${ws}: ${f} must be a date`); });
      ["revisedStart", "revised", "actual"].forEach((f) => optDate(s[f], `${ws} ${f}`));
      if (!STEP.includes(s.status)) err(`${ws}: status must be one of ${STEP.join(", ")}`);
      if (s.status === "done" && !s.actual) warn(`${ws}: done but has no actual date`);
      if (s.start && s.planned && Date.parse(s.planned) < Date.parse(s.start)) err(`${ws}: planned end is before start`);
    });
    if (c.deadline) optDate(c.deadline.date, `${w} deadline`);
  });
  (D.attention || []).forEach((a, i) => { if (!["critical", "warning", "info"].includes(a.severity)) err(`attention[${i}]: severity must be critical, warning or info`); if (!known(a.item)) err(`attention[${i}]: item "${a.item}" is not in items`); optDate(a.due, `attention[${i}] due`); });
  (D.waiting || []).forEach((x, i) => { if (!isDate(x.since)) err(`waiting[${i}]: since must be a date`); if (!known(x.item)) err(`waiting[${i}]: item "${x.item}" is not in items`); });
  (D.agenda || []).forEach((x, i) => { if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(x.at || "")) err(`agenda[${i}]: at must look like 2026-11-27T14:30`); if (!known(x.item)) err(`agenda[${i}]: item "${x.item}" is not in items`); });
  (D.levels || []).forEach((x, i) => { if (typeof x.value !== "number") err(`levels[${i}]: value must be a number`); });
  if (D.tasks) {
    (D.tasks.items || []).forEach((t, i) => {
      const w = `tasks.items[${i}] "${t.title || ""}"`;
      if (!t.title) err(`${w}: title is missing`);
      optDate(t.due, w + " due");
      if (t.time != null && !/^\d{2}:\d{2}$/.test(t.time)) err(`${w}: time must look like 14:30`);
      if (!["open", "done"].includes(t.status)) err(`${w}: status must be open or done`);
      if (t.createdBy != null && !["assistant", "owner"].includes(t.createdBy)) err(`${w}: createdBy must be assistant or owner`);
      if (t.status === "open" && t.createdBy === "assistant" && !t.due) err(`${w}: you created this task without a due date. Ask the owner for one (manual 7.7 A, 7.8)`);
      if (t.status === "open" && t.createdBy === "owner" && !t.due) warn(`${w}: the owner's task has no due date. Ask them for a target date (manual 7.7 A)`);
      if (t.status === "done") optDate(t.doneOn, w + " doneOn");
      if (!known(t.item)) err(`${w}: item "${t.item}" is not in items`);
    });
  }
  if (D.timezone) {
    try { new Intl.DateTimeFormat("en", { timeZone: D.timezone }); } catch (e) { err(`data.json: timezone "${D.timezone}" is not a real time zone. Use a name like Europe/Madrid`); }
  } else warn("data.json has no timezone. Add the owner's, for example \"Europe/Madrid\", so times and today's date show correctly");
  if (/Z$/.test(D.updatedAt || "") && !D.timezone) err("data.json: updatedAt is in UTC (ends in Z) but there is no timezone. Write it with the owner's offset, for example 2026-11-27T09:40:00+01:00");
  (D.goals || []).forEach((g, i) => {
    const w = `goals[${i}] "${g.title || ""}"`;
    if (!g.title) err(`${w}: title is missing`);
    if (typeof g.current !== "number" || typeof g.target !== "number") err(`${w}: current and target must be numbers`);
    optDate(g.start, w + " start"); optDate(g.due, w + " due");
    (g.history || []).forEach((h, j) => { if (!isDate(h.date) || typeof h.value !== "number") err(`${w} history[${j}]: needs a date and a number`); });
  });
  (D.habits || []).forEach((h, i) => {
    const w = `habits[${i}] "${h.name || ""}"`;
    if (!h.name) err(`${w}: name is missing`);
    (h.done || []).forEach((d) => { if (!isDate(d)) err(`${w}: "${d}" in done is not a date`); });
    if (h.perWeek != null && (typeof h.perWeek !== "number" || h.perWeek < 1 || h.perWeek > 7)) err(`${w}: perWeek must be 1 to 7`);
  });
  if (D.practice) {
    (D.practice.sessions || []).forEach((s, i) => {
      const w = `practice.sessions[${i}]`;
      if (!isDate(s.date)) err(`${w}: date must be a date`);
      if (typeof s.score !== "number" || typeof s.total !== "number" || s.total <= 0 || s.score < 0 || s.score > s.total) err(`${w}: score and total must be numbers, with 0 <= score <= total`);
    });
    (D.practice.topics || []).forEach((t, i) => {
      const w = `practice.topics[${i}] "${t.topic || ""}"`;
      if (!t.topic) err(`${w}: topic is missing`);
      if (typeof t.mastery !== "number" || t.mastery < 0 || t.mastery > 100) err(`${w}: mastery must be 0 to 100`);
      optDate(t.nextReview, w + " nextReview");
    });
  }
  if (D.mail) ["needsReply", "savedForLater"].forEach((k) => (D.mail[k] || []).forEach((m, i) => { if (!isDate(m.received)) err(`mail.${k}[${i}]: received must be a date`); }));
  if (D.sample) warn("data.json still says sample: true. Remove it once the data is real");
}

// dashboard.json and custom components
const L = load("dashboard.json");
if (L === null) warn("dashboard.json is missing; the page will use its default layout");
const custom = new Set();
if (L) {
  (L.components || []).forEach((p) => {
    if (!/^components\/[\w-]+\.js$/.test(p)) { err(`dashboard.json components: "${p}" must look like components/name.js`); return; }
    const f = join(dir, p);
    if (!existsSync(f)) { err(`${p} is listed but the file is missing`); return; }
    const src = readFileSync(f, "utf8");
    FORBIDDEN.forEach(([re, what]) => { if (re.test(src)) err(`${p} uses ${what}, which is not allowed. Build markup with k.h helpers only`); });
    const m = [...src.matchAll(/WorkOS\.register\(\s*["']([\w-]+)["']/g)].map((x) => x[1]);
    if (!m.length) err(`${p} never calls WorkOS.register("name", ...)`);
    m.forEach((n) => custom.add(n));
    try { new Function("WorkOS", src); } catch (e) { err(`${p} has a syntax error: ${e.message}`); }
  });
  const flat = (L.sections || []).flat();
  flat.forEach((k) => { if (!COMPONENTS.includes(k) && !custom.has(k)) err(`dashboard.json sections: "${k}" is not a built-in component or a registered custom one`); });
  (L.sections || []).forEach((s) => { if (Array.isArray(s) && s.length !== 2) err("dashboard.json sections: a row must hold exactly 2 components"); });
  (L.tiles || []).forEach((t, i) => {
    if (typeof t === "string" && !TILES.includes(t)) err(`dashboard.json tiles[${i}]: "${t}" is not a tile. Use one of ${TILES.join(", ")} or a metric object`);
    if (t && typeof t === "object" && !["count", "sum", "avg", "min", "max", undefined].includes(t.op)) err(`dashboard.json tiles[${i}]: op must be count, sum, avg, min or max`);
  });
  if ((L.tiles || []).length > 4) err("dashboard.json: at most 4 tiles");
  if (D && L.components && L.components.length) custom.forEach((n) => { if (!(D.custom && D.custom[n])) warn(`custom component "${n}" has no data under custom.${n} in data.json`); });
}

// Secrets, copied mail and personal data: data.json is public
const SECRET = [
  [/\b(?:sk|pk|rk|ghp|gho|ghs|github_pat|xox[abpr])[-_][A-Za-z0-9_]{16,}/, "something that looks like an access key"],
  [/\bAIza[0-9A-Za-z_\-]{30,}/, "something that looks like a Google key"],
  [/\beyJ[A-Za-z0-9_\-]{20,}\.[A-Za-z0-9_\-]{20,}/, "something that looks like a login token"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"]
];
const SECRET_WORDS = /\b(password|passcode|otp|one[- ]time code|verification code|pin code|api[_ ]?key|secret key|cvv)\b/i;
// International (+country code) numbers and common national formats; task refs and dates do not match
const PHONE = /\+\d[\d\s().-]{7,}\d|\(\d{2,4}\)\s?\d{3,4}[-\s.]?\d{3,4}\b|(?<![\w./-])0\d{9,10}(?![\w./-])/;
function scan(value, path) {
  if (typeof value === "string") {
    SECRET.forEach(([re, what]) => { if (re.test(value)) err(`${path} contains ${what}. Remove it: this file is public`); });
    if (SECRET_WORDS.test(value)) warn(`${path} mentions a password or code. Make sure no secret is written here`);
    if (value.length > 400) warn(`${path} is ${value.length} characters long. Keep only a one-line summary, never a copied email or document`);
    if (PHONE.test(value)) warn(`${path} contains a phone number. Keep phone numbers off the dashboard unless the user agreed`);
  } else if (Array.isArray(value)) value.forEach((v, i) => scan(v, `${path}[${i}]`));
  else if (value && typeof value === "object") Object.keys(value).forEach((k) => scan(value[k], `${path}.${k}`));
}
if (D) {
  scan(D, "data.json");
  const size = statSync(join(dir, "data.json")).size;
  if (size > 2 * 1024 * 1024) err(`data.json is ${(size / 1048576).toFixed(1)} MB. Archive finished items (over 2 MB makes the dashboard slow)`);
  else if (size > 500 * 1024) warn(`data.json is ${Math.round(size / 1024)} KB. Archive finished items soon`);
  if ((D.activity || []).length > 50) warn(`activity has ${(D.activity || []).length} entries. Keep the newest 50; move the rest to the archive`);
  const today = (D.updatedAt || "").slice(0, 10);
  if (today) {
    const old = (D.items || []).filter((o) => o.status === "done" && o.keyDate && (Date.parse(today) - Date.parse(o.keyDate)) / 864e5 > 45);
    if (old.length) warn(`${old.length} finished item(s) are older than 45 days. Move them to the archive`);
    if (Date.parse(D.updatedAt) - Date.now() > 864e5) warn("updatedAt is in the future. Check the date and the time zone");
  }
}
if (L) scan(L, "dashboard.json");

// Repo-level checks: private files stay private
if (repoMode) {
  ["state.json", "workflow.json"].forEach((f) => {
    if (!existsSync(f)) err(`${f} is missing from the workspace folder`);
    else { try { JSON.parse(readFileSync(f, "utf8").replace(/^\uFEFF/, "")); } catch (e) { err(`${f} is not valid JSON: ${e.message}`); } }
    if (existsSync(join("site", f))) err(`site/${f} exists. Private files must never be inside site/, which is published`);
  });
  ["archive", "backups", "out", "learning"].forEach((d) => { if (existsSync(join("site", d))) err(`site/${d} exists. It must stay outside site/`); });
  if (!existsSync(join("site", "robots.txt"))) warn("site/robots.txt is missing; search engines may list the dashboard");
  if (existsSync("state.json")) {
    try {
      const S = JSON.parse(readFileSync("state.json", "utf8").replace(/^\uFEFF/, ""));
      SECRET.forEach(([re, what]) => { if (re.test(JSON.stringify(S))) err(`state.json contains ${what}. Never store secrets in files`); });
      (S.channels || []).forEach((c, i) => {
        if (c.readOnly !== true) err(`state.json channels[${i}] (${c.kind || "?"}): every work channel must be read-only`);
      });
    } catch (e) { /* reported above */ }
  }
}

warnings.forEach((w) => console.log("WARN  " + w));
errors.forEach((e) => console.log("ERROR " + e));
console.log(errors.length ? `\n${errors.length} problem(s). Fix them before saving.` : "\nAll checks passed.");
process.exit(errors.length ? 1 : 0);
