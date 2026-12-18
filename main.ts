// Entry program for the make.fun boost-x-daily-20261217-2000 bounty.
// The entry itself is the four X quote posts named in POSTS.json, each
// answering a different newest @makefunai post. This program validates
// that list and copies it to the output directory unchanged, so both
// grader runs write identical bytes. Node 22, standard library only,
// no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error("POSTS.json must be an object with a posts array");
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}`);
  process.exit(1);
}

const postUrl = /^https:\/\/(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string" || !postUrl.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  if (seen.has(post)) {
    console.error(`duplicate X post address: ${post}`);
    process.exit(1);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
// The house reads POSTS.json from the repository itself; this copy only
// proves the program runs cleanly twice with identical output.
console.log(`copied ${posts.length} post addresses to ${outputDir}/POSTS.json`);
