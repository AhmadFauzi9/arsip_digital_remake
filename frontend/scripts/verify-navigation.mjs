import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../src/", import.meta.url));
const cache = new Map();
async function moduleURL(file) {
  if (cache.has(file)) return cache.get(file);
  let source = await readFile(file, "utf8");
  for (const match of [...source.matchAll(/from\s+"([@.][^"]+)"/g)]) {
    let target = match[1].startsWith("@/") ? path.join(src, match[1].slice(2)) : path.resolve(path.dirname(file), match[1]);
    if (!path.extname(target)) target += ".js";
    source = source.replace(match[0], `from ${JSON.stringify(await moduleURL(target))}`);
  }
  const url = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
  cache.set(file, url); return url;
}
const { buildSidebarNavigation } = await import(await moduleURL(path.join(src, "modules/shell/models/navigation.js")));
const { searchPages } = await import(await moduleURL(path.join(src, "modules/shell/models/search.js")));
for (const role of ["admin", "superuser", "superadmin", "guru", "wali_kelas", "siswa"]) {
  const { sections } = buildSidebarNavigation({ pathname: "/setor-nilai", role, user: { role }, loading: false, hasPermission: () => true });
  const items = sections.flatMap(section => section.items.flatMap(item => item.group ? item.group.items : [item.link]));
  const links = items.filter(item => item.href && !item.disabled);
  assert.equal(new Set(links.map(item => item.href)).size, links.length, `Duplicate navigation for ${role}`);
  assert.equal(links.some(item => item.href === "/setor-nilai" && item.active), role !== "siswa");
  assert.equal(searchPages("setor nilai", role).some(item => item.href === "/setor-nilai"), role !== "siswa");
  assert.equal(links.some(item => item.href === "/cetak-raport"), ["admin", "superuser", "superadmin", "wali_kelas"].includes(role));
  assert.equal(searchPages("cetak raport", role).some(item => item.href === "/cetak-raport"), ["admin", "superuser", "superadmin", "wali_kelas"].includes(role));
  assert.equal(links.some(item => item.href === "/settings/raport"), ["admin", "superuser", "superadmin", "wali_kelas"].includes(role));
  assert.equal(searchPages("pengaturan raport", role).some(item => item.href === "/settings/raport"), ["admin", "superuser", "superadmin", "wali_kelas"].includes(role));
  for (const item of links) await access(path.join(src, "app/(dashboard)", item.href, "page.jsx"));
}
console.log("Navigation: ready sidebar routes exist, no duplicates, Setor Nilai role/search/active state passed.");
