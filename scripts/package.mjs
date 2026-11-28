// Builds the release files. Zip paths use forward slashes; backslash paths break on Linux agents.
//   dist/work-assistant-skill.zip    the skill, work-assistant/ at the root (upload or install)
//   dist/work-assistant-gemini.zip   the same without .mjs scripts, which Gemini does not accept
//   dist/work-assistant-guide.md     the whole guide as one file, for apps that cannot install skills
//   dist/dashboard-template.html     the dashboard template that goes with the one-file guide
// Usage: node scripts/package.mjs   (Node 18+, no packages)
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { deflateRawSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};

function walk(d, out = []) {
  for (const n of readdirSync(d).sort()) {
    const p = join(d, n);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}

// entries: [{ name: "a/b.txt", data: Buffer }]
function zip(entries) {
  const locals = [], centrals = [];
  let offset = 0;
  const time = 0, date = ((2026 - 1980) << 9) | (1 << 5) | 1; // fixed date so builds are repeatable
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, "utf8");
    const comp = deflateRawSync(data, { level: 9 });
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8); local.writeUInt16LE(time, 10); local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    locals.push(local, nameBuf, comp);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8); central.writeUInt16LE(8, 10); central.writeUInt16LE(time, 12);
    central.writeUInt16LE(date, 14); central.writeUInt32LE(crc, 16); central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(data.length, 24); central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuf);
    offset += 30 + nameBuf.length + comp.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}

const entriesFrom = (dir, prefix) => walk(dir).map((p) => ({
  name: prefix + relative(dir, p).split(sep).join("/"),
  data: readFileSync(p),
}));

mkdirSync(join(root, "dist"), { recursive: true });

const skillDir = join(root, "skills", "work-assistant");
const out = (name, data, note) => {
  writeFileSync(join(root, "dist", name), data);
  console.log("dist/" + name.padEnd(30) + note);
};

const skill = entriesFrom(skillDir, "work-assistant/");
out("work-assistant-skill.zip", zip(skill), skill.length + " files");

const gemini = skill.filter((e) => !e.name.endsWith(".mjs"));
out("work-assistant-gemini.zip", zip(gemini), gemini.length + " files");

// One-file guide for chat apps
const text = (rel) => readFileSync(join(skillDir, rel), "utf8");
const fence = "`".repeat(4);
const parts = [
  "# Work Assistant: complete guide",
  "This one file holds the whole work-assistant skill, for apps that cannot install skills. " +
    "Where it names a file (for example `references/manual.md`), look for the section with that name below. " +
    "The dashboard template is the separate file `dashboard-template.html` (called `site/index.html` in the text).",
  "To install: keep both files in your workspace, save the note under Memory note below with your memory feature, " +
    "tell the person, and start setup (Part 3).",
];
const add = (rel, body) => parts.push("---\n\n## File: " + rel + "\n\n" + body.trim());
add("SKILL.md", text("SKILL.md").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, ""));
add("references/manual.md", text("references/manual.md"));
for (const n of ["muse", "chatgpt", "gemini", "other"]) add("references/platforms/" + n + ".md", text("references/platforms/" + n + ".md"));
for (const n of readdirSync(join(skillDir, "references", "roles")).sort()) add("references/roles/" + n, text("references/roles/" + n));
for (const rel of ["state.json", "workflow.json", "site/data.json", "site/dashboard.json", "site/schema/data.schema.json", "site/schema/dashboard.schema.json"]) {
  add("assets/workspace/" + rel, fence + "json\n" + text("assets/workspace/" + rel).trim() + "\n" + fence);
}
const guide = parts.join("\n\n") + "\n";
out("work-assistant-guide.md", guide, Math.round(Buffer.byteLength(guide) / 1024) + " KB");
out("dashboard-template.html", readFileSync(join(skillDir, "assets", "workspace", "site", "index.html")), "template");
