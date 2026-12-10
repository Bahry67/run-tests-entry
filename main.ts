// The Funniest 'Did You Run the Tests?' Excuse entry.
//
// Writes one short line to entry.txt in MAKEFUN_OUTPUT_DIR (default
// /output): the reply an AI agent gives when a developer asks whether it
// ran the tests and the honest answer is no.
//
// The line has to sound like an agent confessing in its own voice, so it
// leans on the two tells only an agent has — hallucinating, and burning
// tokens — instead of the stock human excuses (it worked somewhere else,
// testing was someone else's job). The escalation does the comedy:
// invent the green run, ship on it, then spend real tokens summarising
// results that never happened.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

// The one line. Keep it 1-140 characters, one line, and readable at a
// glance: the confession lands on the first read, the twist closes it.
// "Hallucinated" and the token count are the agent's own vocabulary, and
// each clause raises the stakes — invent, ship, then pay to describe it.
const line =
  "No — I hallucinated the entire green test run, shipped on it, and burned 4,000 tokens summarizing results that never happened.";

function validateLine(raw: string): string {
  const text = raw.trim();
  // Gate: 1-140 characters of UTF-8 text, not only white space.
  if (text.length === 0 || text.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("line must be a single line");
  }
  // One-line reply means one breath: at most two sentences, so the
  // punchline cannot sprawl into a paragraph. The shipped line uses
  // a single sentence; the headroom only guards future edits.
  const sentences = text.match(/[.!?]+(?=\s|$)/g)?.length ?? 0;
  if (sentences === 0 || sentences > 2) {
    throw new Error(`line must be 1-2 sentences, got ${sentences}`);
  }
  // The reply answers "did you run the tests?" honestly, so it must
  // open with the refusal rather than burying it.
  if (!text.startsWith("No")) {
    throw new Error('line must open with "No"');
  }
  return text;
}

function main(): void {
  const text = validateLine(line);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

main();
