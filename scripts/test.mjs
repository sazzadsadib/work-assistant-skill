// Checks the skill, the starter working folder and every example, and builds every example dashboard.
// Usage: node scripts/test.mjs   (Node 18+, no packages)
import { readFileSync, readdirSync, statSync, cpSync, mkdtempSync, rmSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skill = join(root, "skills", "work-assistant");
const errors = [];
const ok = (m) => console.log("ok    " + m);
const bad = (m) => { errors.push(m); console.log("FAIL  " + m); };

function walk(d, out = []) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

// 1. SKILL.md frontmatter
const md = readFileSync(join(skill, "SKILL.md"), "utf8").replace(/^\uFEFF/, "");
const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fm) bad("SKILL.md has no frontmatter");
else {
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
  const desc = (fm[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim().replace(/^["']|["']$/g, "");
  if (!name || !/^[a-z0-9-]{1,64}$/.test(name)) bad("SKILL.md name must be lowercase letters, digits and hyphens, 1-64 chars");
  else if (name !== "work-assistant") bad("SKILL.md name must match the folder name (work-assistant)");
  else ok("SKILL.md name: " + name);
  if (!desc) bad("SKILL.md has no description");
  else if (desc.length > 160) bad("SKILL.md description is " + desc.length + " chars (keep it at 160 or less: claude.ai allows 200, OpenClaw recommends 160)");
  else ok("SKILL.md description: " + desc.length + " chars");
  const allowed = ["name", "description", "license", "compatibility", "metadata", "allowed-tools"];
  const extra = [...fm[1].matchAll(/^([A-Za-z_-]+):/gm)].map((m) => m[1]).filter((k) => !allowed.includes(k));
  extra.length ? bad("SKILL.md frontmatter keys that claude.ai rejects: " + extra.join(", ")) : ok("SKILL.md frontmatter uses only standard keys");
  if (md.split("\n").length > 500) bad("SKILL.md is over 500 lines");
}
for (const f of walk(skill)) {
  if (statSync(f).size > 256 * 1024) bad("over 256 KiB (OpenClaw rejects it): " + relative(root, f));
}
const rules = (t) => new Set([...t.matchAll(/^(\d{1,2})\. /gm)].map((m) => +m[1]).filter((n) => n <= 16));
const rulesBlock = (md.split("## Standing rules")[1] || "").split("## Every time")[0];
rules(rulesBlock).size === 16 ? ok("SKILL.md has 16 standing rules") : bad("SKILL.md should have 16 standing rules");
const notes = [...md.matchAll(/references\/platforms\/([a-z-]+)\.md/g)].map((m) => m[1] + ".md").sort();
const onDisk = readdirSync(join(skill, "references", "platforms")).sort();
JSON.stringify(notes) === JSON.stringify(onDisk) ? ok("platform notes: " + onDisk.length) : bad("platform notes in SKILL.md and on disk differ");
const market = JSON.parse(readFileSync(join(root, ".claude-plugin", "marketplace.json"), "utf8"));
market.name && market.owner?.name && market.plugins?.[0]?.source === "./" ? ok("Claude plugin listing") : bad("bad .claude-plugin/marketplace.json");

// 2. Files the manual and SKILL.md point to exist
for (const f of ["references/manual.md", "references/roles/README.md", "assets/workspace/check.mjs", "assets/workspace/build.mjs",
  "assets/workspace/state.json", "assets/workspace/workflow.json", "assets/workspace/site/index.html"]) {
  existsSync(join(skill, f)) ? ok("exists: " + f) : bad("missing: " + f);
}
const roleLinks = [...md.matchAll(/roles\/([a-z-]+)\.md/g)].map((m) => m[1]);
for (const r of new Set(roleLinks)) {
  if (!existsSync(join(skill, "references", "roles", r + ".md"))) bad("SKILL.md names a missing role file: " + r);
}

// 3. JSON files parse
for (const f of walk(skill).filter((p) => p.endsWith(".json"))) {
  try { JSON.parse(readFileSync(f, "utf8").replace(/^\uFEFF/, "")); }
  catch (e) { bad("bad JSON: " + relative(root, f) + " (" + e.message + ")"); }
}
ok("all JSON files parse");

// 4. Install page and links
const install = readFileSync(join(root, "INSTALL.md"), "utf8");
for (const need of ["openclaw skills install", "hermes skills install", "gemini skills install", "Memory note", "work-assistant-skill.zip", "work-assistant-guide.md"]) {
  if (!install.includes(need)) bad("INSTALL.md is missing: " + need);
}
const note = (md.split("## Memory note")[1] || "").match(/```\r?\n([\s\S]*?)```/)?.[1].trim() || "";
// Invisible characters hide text from people, and install scanners block skills that contain them
const invisible = new RegExp("[" + [0x200b, 0x200c, 0x200d, 0x2060, 0x2062, 0x2063, 0x2064, 0xfeff, 0x202a, 0x202b, 0x202c, 0x202d, 0x202e, 0x2066, 0x2067, 0x2068, 0x2069]
  .map((c) => String.fromCharCode(c)).join("") + "]");
for (const f of walk(skill)) {
  if (invisible.test(readFileSync(f, "utf8"))) bad("invisible character in " + relative(root, f));
}
// The README copy of the rules must match the skill, and its links to its own headings must work
const readme = readFileSync(join(root, "README.md"), "utf8");
const numbered = (t) => t.split("\n").map((l) => l.trim()).filter((l) => /^(\d{1,2}\. |- )/.test(l));
const fullCopy = (readme.split("### Full rules")[1] || "").split("</details>")[0];
numbered(rulesBlock).every((l) => numbered(fullCopy).includes(l)) ? ok("README full rules match SKILL.md") : bad("README full rules differ from SKILL.md");
const slug = (h) => h.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, "").replace(/ /g, "-");
const headings = new Set([...readme.replace(/```[\s\S]*?```/g, "").matchAll(/^#{1,4} (.+)$/gm)].map((m) => slug(m[1])));
for (const m of readme.matchAll(/\]\(#([^)]+)\)/g)) if (!headings.has(m[1])) bad("README link to a missing heading: #" + m[1]);
note && note.length <= 600 ? ok("memory note: " + note.length + " chars") : bad("SKILL.md needs a memory note of 600 characters or less");
for (const f of walk(skill)) {
  if (/\b(AGENTS|CLAUDE|GEMINI|SOUL)\.md\b/.test(readFileSync(f, "utf8"))) bad("the skill must not point an agent at its instruction files: " + relative(root, f));
}
let links = 0;
for (const f of walk(root).filter((p) => p.endsWith(".md") && !/[\\/](\.git|dist|node_modules)[\\/]/.test(p))) {
  for (const m of readFileSync(f, "utf8").matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)(#[^)]*)?\)/g)) {
    links++;
    if (!existsSync(join(dirname(f), m[1]))) bad("broken link in " + relative(root, f) + ": " + m[1]);
  }
}
ok("checked " + links + " local links");

// 5. Starter + examples: check and build in a temp copy
const tmp = mkdtempSync(join(tmpdir(), "wa-test-"));
const ws = join(tmp, "workspace");
cpSync(join(skill, "assets", "workspace"), ws, { recursive: true });
const run = (args) => execFileSync(process.execPath, args, { cwd: ws, stdio: "pipe", encoding: "utf8" });
const dashOut = join(root, "dist", "dashboards");
mkdirSync(dashOut, { recursive: true });

try { run(["check.mjs"]); ok("starter working folder passes check"); }
catch (e) { bad("starter working folder fails check:\n" + (e.stdout || e.message)); }

const exDir = join(ws, "site", "examples");
const examples = readdirSync(exDir).filter((n) => statSync(join(exDir, n)).isDirectory());
for (const ex of examples) {
  const rel = "site/examples/" + ex;
  try { run(["check.mjs", rel]); ok("example passes check: " + ex); }
  catch (e) { bad("example fails check: " + ex + "\n" + (e.stdout || e.message)); continue; }
  try {
    run(["build.mjs", rel]);
    const html = readFileSync(join(ws, "out", "dashboard.html"), "utf8");
    if (!html.includes('id="workos-data"')) throw new Error("no embedded data");
    if (/<script[^>]+src=["']https?:/i.test(html)) throw new Error("loads an outside script");
    copyFileSync(join(ws, "out", "dashboard.html"), join(dashOut, ex + ".html"));
    ok("example builds: " + ex + " (" + Math.round(html.length / 1024) + " KB)");
  } catch (e) { bad("example fails build: " + ex + "\n" + (e.stdout || e.message)); }
}
rmSync(tmp, { recursive: true, force: true });

// 6. No personal data or secrets in the repo
const textFiles = walk(root).filter((p) => !/[\\/](\.git|dist|node_modules)[\\/]/.test(p) && /\.(md|txt|json|mjs|js|html|yml)$/.test(p));
const secret = /(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[bp]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY)/;
const email = /[A-Za-z0-9._%+-]+@(gmail|yahoo|hotmail|outlook)\.com/i;
// Text read with the wrong encoding and saved again shows these character pairs.
const garbled = new RegExp([[0xe2, 0x20ac], [0xc2, 0xb7], [0xe0, 0xa6], [0xe0, 0xa7], [0xc3, 0xa9], [0xc3, 0x2014], [0xef, 0xbb]]
  .map((p) => String.fromCharCode(...p)).concat(String.fromCharCode(0xfffd)).join("|"));
const longDash = new RegExp("[" + String.fromCharCode(0x2013, 0x2014) + "]");
for (const f of textFiles) {
  const t = readFileSync(f, "utf8");
  if (garbled.test(t)) bad("garbled characters in " + relative(root, f));
  if (/\.(md|txt)$/.test(f) && longDash.test(t)) bad("em or en dash in " + relative(root, f));
  if (secret.test(t)) bad("looks like a secret in " + relative(root, f));
  if (email.test(t)) bad("personal email address in " + relative(root, f));
}
ok("scanned " + textFiles.length + " text files for secrets and personal emails");

console.log("");
if (errors.length) { console.log(errors.length + " problem(s)."); process.exit(1); }
console.log("All tests passed. Example dashboards: dist/dashboards/");
