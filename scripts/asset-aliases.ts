import { Data, Effect, FileSystem } from "effect";
import { join } from "node:path";

// These paths are still referenced by cached HTML from the previous host.
const aliases = [
  ["index-DnVGT7S-.js", /^index-.*\.js$/],
  ["worker-CHLR4p0a.js", /^worker-.*\.js$/],
  ["index-DwYn0ulI.css", /^index-.*\.css$/],
] as const;
class AmbiguousAsset extends Data.TaggedError("AmbiguousAsset")<{
  readonly legacy: string;
  readonly matches: readonly string[];
}> {
  override get message() {
    return `Expected one Vite output for ${this.legacy}; found ${this.matches.length}`;
  }
}
export const preserveAssetUrls = Effect.fn("smalltalk.preserveAssetUrls")(
  function* (directory: string) {
    const fs = yield* FileSystem.FileSystem;
    const files = yield* fs.readDirectory(directory);
    const copies: { from: string; to: string }[] = [];
    for (const [legacy, pattern] of aliases) {
      const matches = files.filter(
        (name) => name !== legacy && pattern.test(name),
      );
      if (matches.length === 0 && files.includes(legacy)) continue;
      const [source] = matches;
      if (!source || matches.length !== 1)
        return yield* new AmbiguousAsset({ legacy, matches });
      copies.push({
        from: join(directory, source),
        to: join(directory, legacy),
      });
    }
    for (const { from, to } of copies) yield* fs.copyFile(from, to);
  },
);
