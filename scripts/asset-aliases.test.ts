import { NodeFileSystem } from "@effect/platform-node";
import { Effect } from "effect";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { preserveAssetUrls } from "./asset-aliases.ts";
const run = (dir: string) =>
  Effect.runPromise(
    preserveAssetUrls(dir).pipe(Effect.provide(NodeFileSystem.layer)),
  );
await test("all legacy aliases point to current files, including after a second run", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "smalltalk-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const files = [
    ["index-new.js", "index-DnVGT7S-.js"],
    ["worker-new.js", "worker-CHLR4p0a.js"],
    ["index-new.css", "index-DwYn0ulI.css"],
  ] as const;
  for (const [name] of files) await writeFile(join(dir, name), name);
  await run(dir);
  await run(dir);
  for (const [name, alias] of files)
    assert.equal(await readFile(join(dir, alias), "utf8"), name);
});
await test("duplicate outputs fail before any aliases are copied", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "smalltalk-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  for (const name of [
    "index-new.js",
    "worker-a.js",
    "worker-b.js",
    "index-new.css",
  ])
    await writeFile(join(dir, name), name);
  await assert.rejects(run(dir), /Expected one Vite output/);
  await assert.rejects(readFile(join(dir, "index-DnVGT7S-.js")), {
    code: "ENOENT",
  });
});
