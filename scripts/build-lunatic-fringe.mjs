#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Build datasets/web-games/lunatic-fringe.html from a checkout of jackinloadup/lunatic-fringe.
// Usage:
//   git clone https://github.com/jackinloadup/lunatic-fringe /path/lf
//   git -C /path/lf checkout 088445dac8df8b1343c6578237768e72c2902568
//   node scripts/build-lunatic-fringe.mjs /path/lf datasets/web-games/lunatic-fringe.html
// The output is byte-for-byte reproducible from that commit.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const [repo, out] = process.argv.slice(2);
const read = (p) => readFileSync(path.join(repo, p));
const mime = { ".png": "image/png", ".ogg": "audio/ogg", ".mp3": "audio/mpeg", ".ttf": "font/ttf" };
const dataUri = (p) => `data:${mime[path.extname(p)]};base64,${read(p).toString("base64")}`;
const commit = execFileSync("git", ["-C", repo, "rev-parse", "HEAD"]).toString().trim();

// 1. Join the ES modules into one module script, in the order the browser itself evaluates them
//    (depth-first from the entry, each file after its imports). Every import is a single-line named
//    import of a relative file and every export is "export class/const/function", so the join is exact:
//    drop the import lines and the "export " keywords. The game code is otherwise unchanged.
const importRe = /^\s*import \{[^}]*\} from ['"](\.[^'"]+)['"];?\s*$/;
const order = [];
const seen = new Set();
function visit(rel) {
  if (seen.has(rel)) return;
  seen.add(rel);
  const src = read(rel).toString().replace(/^\uFEFF/, "");
  for (const line of src.split("\n")) {
    const m = line.match(importRe);
    if (m) visit(path.posix.normalize(path.posix.join(path.posix.dirname(rel), m[1])));
    else if (/^\s*import\b/.test(line)) throw new Error(`unsupported import in ${rel}: ${line}`);
  }
  order.push([rel, src]);
}
visit("src/initializeGame.js");
let js = order.map(([rel, src]) => {
  const body = src.split("\n").filter((l) => !importRe.test(l)).join("\n")
    .replace(/^export (?=(class|const|function|let|var) )/gm, "");
  if (/^\s*export\b/m.test(body)) throw new Error(`unsupported export in ${rel}`);
  return `// ---- ${rel}\n${body}`;
}).join("\n");

// 2. Route every asset path through the inlined table.
const patches = [
  ["this.Sprites[name].src = file;", "this.Sprites[name].src = __lfAsset(file);"],
  ["this.Audio[name].src = fileName + ext;", "this.Audio[name].src = __lfAsset(fileName + ext);"],
];
for (const [from, to] of patches) {
  const n = js.split(from).length - 1;
  if (n !== 1) throw new Error(`expected one "${from}", found ${n}`);
  js = js.replace(from, to);
}

// 3. Asset table: every image and sound the code loads.
const media = read("src/classes/managers/MediaManager.js").toString();
const sprites = [...media.matchAll(/LoadSprite\("[^"]+", "([^"]+)"\)/g)].map((m) => m[1]);
const sounds = [...media.matchAll(/LoadAudio\("[^"]+", "([^"]+)"\)/g)].map((m) => m[1]);
const assets = {};
for (const s of sprites) assets[s] = dataUri(s);
for (const s of sounds) {
  let found = 0;
  for (const ext of [".ogg", ".mp3"]) {
    if (existsSync(path.join(repo, s + ext))) { assets[s + ext] = dataUri(s + ext); found++; }
  }
  if (!found) throw new Error(`no audio for ${s}`);
}
const preamble = `const __LF_ASSETS = ${JSON.stringify(assets)};
// Added for the single-file build: an asset path maps to its inlined copy. A sound that exists in only
// one format falls back to that format, so browsers without Ogg still hear it when an MP3 exists.
function __lfAsset(p) {
  if (__LF_ASSETS[p]) return __LF_ASSETS[p];
  const alt = p.endsWith(".ogg") ? p.slice(0, -4) + ".mp3" : p.endsWith(".mp3") ? p.slice(0, -4) + ".ogg" : null;
  return (alt && __LF_ASSETS[alt]) || p;
}
`;

// 4. CSS with fonts and images inlined.
let css = read("main.css").toString().replace(/url\((['"]?)((?:images|fonts)\/[^'")]+)\1\)/g,
  (_, _q, p) => `url("${dataUri(p)}")`);

// 5. The page.
let html = read("index.html").toString().replace(/^\uFEFF/, "");
const swaps = [
  [/\s*<link rel="shortcut icon" href="favicon.ico" \/>/, ""],
  [/<link rel="stylesheet" type="text\/css" href="main.css">/, () => `<style>\n${css}\n</style>`],
  [/<script src="src\/initializeGame.js" type="module"><\/script>/,
    () => `<script type="module">\n${preamble}\n${js}\n</script>`],
];
for (const [re, to] of swaps) {
  if (!re.test(html)) throw new Error(`missing ${re}`);
  html = html.replace(re, to);
}
html = html.replace(/src="(images\/[^"]+)"/g, (_, p) => `src="${dataUri(p)}"`);
if (/(?:src|href)="(?:images|audio|fonts|src)\//.test(html)) throw new Error("an asset path was left un-inlined");

const notice = `<!--
  Single-file build of Lunatic Fringe for EFS.
  Source: https://github.com/jackinloadup/lunatic-fringe at commit ${commit}
  Licence: GNU Affero General Public License v3 (full text at the end of this file).
  Changes from upstream: the ES modules are joined into one module script in evaluation order, and every image, sound and
  font is inlined as a data URI, so the game runs as one file with no network requests. Asset paths go
  through a small lookup (__lfAsset) that also falls back to the other audio format. No game logic changed.
  This file is the complete corresponding source of this build.
-->
`;
html = html.replace(/^<!DOCTYPE html>\s*/i, `<!DOCTYPE html>\n${notice}`);
html += `\n<!--\n${read("license.txt").toString().replace(/--/g, "- -")}\n-->\n`;
writeFileSync(out, html);
console.log(`${out}: ${html.length} bytes, ${Object.keys(assets).length} assets, commit ${commit}`);
