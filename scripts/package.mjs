import { readFileSync, writeFileSync } from "node:fs";

const version = process.argv[2];
if (!version) {
  throw new Error("Usage: node scripts/package.mjs <version>");
}

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const overlay = JSON.parse(readFileSync("package.overlay.json", "utf8"));

delete pkg.private;
delete pkg.packageManager;
pkg.version = version;
pkg.description = overlay.description;
pkg.license = "Apache-2.0";
pkg.repository = overlay.repository;
pkg.types = "dist/index.d.ts";
pkg.exports = { ".": { types: "./dist/index.d.ts", default: "./dist/index.js" } };
pkg.files = ["dist", "LICENSE", "NOTICE", "README.md"];
pkg.dependencies = { ...pkg.dependencies, ...overlay.dependencies };
pkg.devDependencies = { ...pkg.devDependencies, ...overlay.devDependencies };
for (const name of Object.keys(pkg.dependencies)) {
  delete pkg.devDependencies[name];
}

writeFileSync("package.json", `${JSON.stringify(pkg, null, 2)}\n`);
