const fs = require("fs");
const path = require("path");

function walk(dir, files = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, files);
    else if (/\.(jsx?|tsx?)$/.test(ent.name)) files.push(p);
  }
  return files;
}

const files = walk("src");
for (const file of files) {
  if (file.includes("apiBase.js")) continue;
  let code = fs.readFileSync(file, "utf8");
  if (!code.includes("import.meta.env.VITE_API_URL")) continue;

  let rel = path
    .relative(path.dirname(file), path.join("src", "utils", "apiBase.js"))
    .replace(/\\/g, "/")
    .replace(/\.js$/, "");
  if (!rel.startsWith(".")) rel = "./" + rel;

  code = code.split("${import.meta.env.VITE_API_URL}").join("${API_BASE}");
  code = code.split("import.meta.env.VITE_API_URL").join("API_BASE");

  if (!code.includes(`from "${rel}"`) && !code.includes(`from '${rel}'`)) {
    const importLine = `import { API_BASE } from "${rel}";\n`;
    const m = code.match(/^(?:import[^\n]*\n)+/);
    if (m) code = m[0] + importLine + code.slice(m[0].length);
    else code = importLine + code;
  }

  fs.writeFileSync(file, code);
  console.log("updated", file, "->", rel);
}
