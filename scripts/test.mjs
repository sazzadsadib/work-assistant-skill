// Checks the skill, the starter working folder and every example, and builds every example dashboard.
// Usage: node scripts/test.mjs   (Node 18+, no packages)
import { readFileSync, readdirSync, statSync, cpSync, mkdtempSync, rmSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skill = join(root, "skill", "work-assistant");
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
const md = readFileSync(join(skill, "SKILL.md"), "utf8").replace(/^﻿/, "");
const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fm) bad("SKILL.md has no frontmatter");
else {
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
  const desc = (fm[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim().replace(/^["']|["']$/g, "");
  if (!name || !/^[a-z0-9-]{1,64}$/.test(name)) bad("SKILL.md name must be lowercase letters, digits and hyphens, 1-64 chars");
  else if (name !== "work-assistant") bad("SKILL.md name must match the folder name (work-assistant)");
  else ok("SKILL.md name: " + name);
  if (!desc) bad("SKILL.md has no description");
  else if (desc.length > 1024) bad("SKILL.md description is " + desc.length + " chars (max 1024)");
  else ok("SKILL.md description: " + desc.length + " chars");
}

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
  try { JSON.parse(readFileSync(f, "utf8").replace(/^﻿/, "")); }
  catch (e) { bad("bad JSON: " + relative(root, f) + " (" + e.message + ")"); }
}
ok("all JSON files parse");

// 4. Owner texts
const soul = readFileSync(join(root, "owner", "SOUL.txt"), "utf8");
soul.length <= 4000 ? ok("owner/SOUL.txt: " + soul.length + " chars") : bad("owner/SOUL.txt is over 4000 chars; many instruction boxes cut it off");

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
for (const f of textFiles) {
  const t = readFileSync(f, "utf8");
  if (secret.test(t)) bad("looks like a secret in " + relative(root, f));
  if (email.test(t)) bad("personal email address in " + relative(root, f));
}
ok("scanned " + textFiles.length + " text files for secrets and personal emails");

console.log("");
if (errors.length) { console.log(errors.length + " problem(s)."); process.exit(1); }
console.log("All tests passed. Example dashboards: dist/dashboards/");
