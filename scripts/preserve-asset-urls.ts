import { NodeFileSystem, NodeRuntime } from "@effect/platform-node";
import { Effect } from "effect";
import { fileURLToPath } from "node:url";
import { preserveAssetUrls } from "./asset-aliases.ts";
const output = fileURLToPath(new URL("../dist/assets/", import.meta.url));
NodeRuntime.runMain(
  preserveAssetUrls(output).pipe(Effect.provide(NodeFileSystem.layer)),
);
