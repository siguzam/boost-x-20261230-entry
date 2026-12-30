import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const ROUND_SLUG = "boost-x-daily-20261230-2000";
const SOURCE_DIR = process.env.MAKEFUN_BOT_DIR || "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const INPUT_NAME = "POSTS.json";

// Keep the scoring references in submission order so a valid set cannot be rearranged.
const EXPECTED_ENTRIES = [
  {
    quoteId: "2138392160387170692",
    targetId: "2138196990378790947",
    playCode: "makefun-lanyard-lily-grove",
  },
  {
    quoteId: "2138392362984562828",
    targetId: "2138196498731155676",
    playCode: "makefun-quiet-tapestry-lagoon",
  },
  {
    quoteId: "2138392532237373787",
    targetId: "2138125667396935809",
    playCode: "makefun-verdant-vessel-sunset",
  },
  {
    quoteId: "2138392750857101804",
    targetId: "2138125125321113842",
    playCode: "makefun-nebula-chain-satchel",
  },
];

function fail(message) {
  console.error(`Validation failed: ${message}`);
  process.exitCode = 1;
}

function describeError(error) {
  return error instanceof Error ? error.message : String(error);
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function extractPostIds(data) {
  if (!isRecord(data) || !Array.isArray(data.posts)) {
    throw new Error('POSTS.json must contain a "posts" array.');
  }
  if (data.posts.length !== EXPECTED_ENTRIES.length) {
    throw new Error(`Expected exactly ${EXPECTED_ENTRIES.length} post URLs.`);
  }

  return data.posts.map((url, index) => {
    if (typeof url !== "string") {
      throw new Error(`Post at position ${index + 1} must be a string.`);
    }
    const match = /^https:\/\/x\.com\/S1guzam\/status\/(\d+)$/.exec(url);
    if (!match) {
      throw new Error(`Post at position ${index + 1} is not a valid quote URL.`);
    }
    return match[1];
  });
}

function ensureUniqueIds(ids) {
  // Duplicate quote posts cannot stand in for two distinct scoring entries.
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) {
      throw new Error(`Quote post id ${id} appears more than once.`);
    }
    seen.add(id);
  }
}

function checkExpectedOrder(ids) {
  // Position maps each quote to its paired liked target and play code for scoring.
  for (let index = 0; index < EXPECTED_ENTRIES.length; index += 1) {
    const expected = EXPECTED_ENTRIES[index];
    if (ids[index] !== expected.quoteId) {
      throw new Error(
        `Post ${index + 1} must use quote id ${expected.quoteId}; received ${ids[index]}.`,
      );
    }
  }
}

async function loadSubmission() {
  const filePath = join(SOURCE_DIR, INPUT_NAME);
  let raw;
  try {
    raw = await readFile(filePath, "utf8");
  } catch (error) {
    throw new Error(`Could not read ${filePath}: ${describeError(error)}`);
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    throw new Error(`Could not parse ${filePath}: ${describeError(error)}`);
  }
}

async function saveVerifiedSubmission(data) {
  await mkdir(OUTPUT_DIR, { recursive: true });
  const destination = join(OUTPUT_DIR, INPUT_NAME);
  const serialized = `${JSON.stringify(data, null, 2)}\n`;
  await writeFile(destination, serialized, "utf8");
}

async function runValidator() {
  const data = await loadSubmission();
  const ids = extractPostIds(data);
  ensureUniqueIds(ids);
  checkExpectedOrder(ids);
  await saveVerifiedSubmission(data);
  console.log(`Validated ${ids.length} posts for ${ROUND_SLUG}.`);
}

runValidator().catch((error) => {
  fail(describeError(error));
});
