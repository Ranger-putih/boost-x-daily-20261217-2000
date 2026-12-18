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

// Every post in this entry comes from the same public X account, so the
// list is rejected when two different handles appear side by side. The
// handle is the path segment between the host and the status segment.
const handles = new Set<string>();
for (const post of posts as string[]) {
  const parts = new URL(post).pathname.split("/").filter(Boolean);
  handles.add(parts[0].toLowerCase());
}
if (handles.size !== 1) {
  console.error(`posts must share one X account, found ${[...handles].join(", ")}`);
  process.exit(1);
}

// Status ids grow with time on X, so a sorted copy doubles as a rough
// posting order. The original order in POSTS.json is left untouched:
// the house reads that file from the repository, not this program.
const statusIds = (posts as string[]).map(
  (post) => new URL(post).pathname.split("/").filter(Boolean)[2],
);
const chronological = [...statusIds].sort((a, b) =>
  a.length === b.length ? (a < b ? -1 : 1) : a.length - b.length,
);
if (chronological.some((id, index) => id !== statusIds[index])) {
  console.error("warning: POSTS.json is not in posting order");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
// The house reads POSTS.json from the repository itself; this copy only
// proves the program runs cleanly twice with identical output.
console.log(`copied ${posts.length} post addresses to ${outputDir}/POSTS.json`);
