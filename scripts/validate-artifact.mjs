import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const workerPath = resolve(projectRoot, "dist/server/index.js");
const manifestPath = resolve(projectRoot, "dist/.openai/hosting.json");

const [source, manifest] = await Promise.all([
  readFile(workerPath, "utf8"),
  readFile(manifestPath, "utf8"),
]);
const config=JSON.parse(manifest);
assert.deepEqual(config,JSON.parse(await readFile(resolve(projectRoot,'.openai/hosting.json'),'utf8')));
assert.ok(config.project_id && !config.static);
assert.equal(config.d1,'DB');
assert.equal(config.r2,'BUCKET');
const migrations=(await readdir(resolve(projectRoot,'drizzle'))).filter(f=>f.endsWith('.sql')).sort();
assert.ok(migrations.length);
const deployed=(await readdir(resolve(projectRoot,'dist'),{recursive:true,withFileTypes:true}))
  .filter(f=>!f.isDirectory()).map(f=>resolve(f.parentPath,f.name)).sort();
assert.deepEqual(deployed,[workerPath,manifestPath,...migrations.map(f=>resolve(projectRoot,'dist/drizzle',f))].sort());
for(const name of migrations){
  assert.ok((await readFile(resolve(projectRoot,'drizzle',name))).equals(
    await readFile(resolve(projectRoot,'dist/drizzle',name))));
}
assert.doesNotMatch(source,/datetrip_preview|seedy@sites\.test|node:sqlite|\.env\.local/);

// A data URL forces ESM parsing even though the generated output has no package.json.
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const workerModule = await import(moduleUrl);
assert.equal(
  typeof workerModule.default?.fetch,
  "function",
  `${pathToFileURL(workerPath)} must export default.fetch`,
);

console.log("Artifact is valid ESM and exports default.fetch");
