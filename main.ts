import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROUND_SLUG = "boost-x-daily-20261230-2000";

const EXPECTED_POSTS = [
  {
    quoteId: "2138392160387170692",
    targetId: "2138196990378790947",
    playCode: "makefun-lanyard-lily-grove",
  },
  {
    quoteId: "2138393900205392216",
    targetId: "2138196498731155676",
    playCode: "makefun-plaza-yogurt-shamrock",
  },
  {
    quoteId: "2138394084612136984",
    targetId: "2138125667396935809",
    playCode: "makefun-windmill-linnet-rain",
  },
  {
    quoteId: "2138392750857101804",
    targetId: "2138125125321113842",
    playCode: "makefun-nebula-chain-satchel",
  },
];

function sourceDirectory() {
  return process.env.MAKEFUN_BOT_DIR || "/bot";
}

function outputDirectory() {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function fail(message) {
  console.error(`Validation failed: ${message}`);
  process.exitCode = 1;
}

function isPostList(value) {
  return Array.isArray(value) && value.length === EXPECTED_POSTS.length;
}

function expectedTableIsComplete() {
  return EXPECTED_POSTS.length === 4 && EXPECTED_POSTS.every((entry) =>
    typeof entry.quoteId === "string" &&
    typeof entry.targetId === "string" &&
    typeof entry.playCode === "string"
  );
}

function parseDocument(raw) {
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("POSTS.json is not valid JSON");
  }
}

function extractIds(posts) {
  const idPattern = /^https:\/\/x\.com\/S1guzam\/status\/(\d+)$/;
  const ids = [];

  for (let index = 0; index < posts.length; index += 1) {
    const post = posts[index];
    if (typeof post !== "string") {
      throw new Error(`post ${index + 1} must be a string`);
    }

    const match = idPattern.exec(post);
    if (!match) {
      throw new Error(`post ${index + 1} must be an exact S1guzam X status URL`);
    }
    ids.push(match[1]);
  }

  return ids;
}

function ensureUniqueIds(ids) {
  if (new Set(ids).size !== ids.length) {
    throw new Error("all four quote post ids must be unique");
  }
}

function matchExpectedOrder(ids) {
  // Position carries the scoring slot, so expected ids follow quote order.
  for (let index = 0; index < EXPECTED_POSTS.length; index += 1) {
    if (ids[index] !== EXPECTED_POSTS[index].quoteId) {
      throw new Error(`post ${index + 1} does not match its expected quote id`);
    }
  }
}

function validateDocument(document) {
  if (!expectedTableIsComplete()) {
    throw new Error("embedded expected post table is incomplete");
  }
  if (document === null || typeof document !== "object" || !isPostList(document.posts)) {
    throw new Error("POSTS.json must contain exactly four posts in an array");
  }

  const ids = extractIds(document.posts);
  // Repeated entries cannot earn separate credit for distinct quote posts.
  ensureUniqueIds(ids);
  // The table binds each slot to its quoted target and accompanying play code.
  matchExpectedOrder(ids);
  return { posts: document.posts };
}

async function loadSourcePosts() {
  const path = join(sourceDirectory(), "POSTS.json");
  let raw;
  try {
    raw = await readFile(path, "utf8");
  } catch {
    throw new Error(`cannot read POSTS.json from ${sourceDirectory()}`);
  }
  return validateDocument(parseDocument(raw));
}

async function saveVerifiedPosts(document) {
  const directory = outputDirectory();
  await mkdir(directory, { recursive: true });
  const path = join(directory, "POSTS.json");
  await writeFile(path, `${JSON.stringify(document, null, 2)}\n`, "utf8");
}

async function runValidator() {
  try {
    const document = await loadSourcePosts();
    await saveVerifiedPosts(document);
    console.log(`Validated ${document.posts.length} posts for ${ROUND_SLUG}`);
  } catch (error) {
    fail(error instanceof Error ? error.message : "unexpected validation error");
  }
}

await runValidator();
