// Work OS one-file builder. Run from the workspace folder after the check passes:
//   node build.mjs                      -> out/dashboard.html
//   node build.mjs site/examples/sales  -> out/dashboard.html built from that folder
// It copies site/index.html and puts data.json, dashboard.json and every custom panel inside it,
// so the result opens with a double-click, on any computer or phone, with no website.
// If you cannot run Node, do the same by hand: see the manual (references/manual.md), Part 12.2.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const dir = process.argv[2] || "site";
const read = (p) => readFileSync(p, "utf8").replace(/^\uFEFF/, "");
const fail = (m) => { console.log("ERROR " + m); process.exit(1); };

// Never build from files that fail the check
try {
  execFileSync(process.execPath, ["check.mjs"].concat(process.argv[2] ? [dir] : []), { stdio: "pipe" });
} catch (e) {
  console.log(String(e.stdout || ""));
  fail("the check failed, so no dashboard was built. Fix the problems above and run again");
}

if (!existsSync("site/index.html")) fail("site/index.html not found. Run this from the workspace folder");
let html = read("site/index.html");
let data, layout;
try { data = JSON.parse(read(join(dir, "data.json"))); } catch (e) { fail("data.json: " + e.message); }
try { layout = existsSync(join(dir, "dashboard.json")) ? JSON.parse(read(join(dir, "dashboard.json"))) : null; } catch (e) { fail("dashboard.json: " + e.message); }

// JSON inside a script tag: escape "<" and line separators so nothing can close the tag early
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
const safe = (obj) => JSON.stringify(obj).replace(/</g, "\\u003c").split(LS).join("\\u2028").split(PS).join("\\u2029");

const put = (id, obj) => {
  const empty = `<script id="${id}" type="application/json">null</script>`;
  if (!html.includes(empty)) fail(`the template has no empty ${id} block. Use a fresh site/index.html`);
  html = html.replace(empty, () => `<script id="${id}" type="application/json">${safe(obj)}</script>`);
};
put("workos-data", data);
if (layout) put("workos-layout", layout);

const marker = "<!-- WORKOS:COMPONENTS -->";
if (!html.includes(marker)) fail("the template has no components marker. Use a fresh site/index.html");
const parts = ((layout && layout.components) || []).map((p) => {
  const f = join(dir, p);
  if (!existsSync(f)) fail(`${p} is listed in dashboard.json but missing`);
  const src = read(f).replace(/<\/script/gi, "<\\/script");
  return `<script type="text/plain" class="workos-component" data-path="${p}">${src}</script>`;
});
html = html.replace(marker, () => parts.join("\n"));

const title = [layout && layout.title, data.workspace].filter(Boolean).join(" · ").replace(/[<>&]/g, "");
if (title) html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`);

mkdirSync("out", { recursive: true });
writeFileSync(join("out", "dashboard.html"), html, "utf8");
console.log(`Built out/dashboard.html (${Math.round(Buffer.byteLength(html) / 1024)} KB) from ${dir}, data as of ${data.updatedAt || "unknown"}`);
