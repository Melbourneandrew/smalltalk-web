// Cached HTML and bookmarks to the old site may still refer to its Vite asset
// names. Serve the current app and compatible worker at those URLs as well.
import { copyFile, readdir } from 'node:fs/promises';

const directory = new URL('../dist/assets/', import.meta.url);
const files = await readdir(directory);
for (const [oldName, pattern] of [
  ['index-DnVGT7S-.js', /^index-.*\.js$/],
  ['worker-CHLR4p0a.js', /^worker-.*\.js$/],
  ['index-DwYn0ulI.css', /^index-.*\.css$/],
]) {
  const matches = files.filter(name => pattern.test(name));
  if (matches.length !== 1) throw new Error(`Expected one output for ${oldName}, found ${matches.length}`);
  if (matches[0] !== oldName) {
    await copyFile(new URL(matches[0], directory), new URL(oldName, directory));
  }
}
