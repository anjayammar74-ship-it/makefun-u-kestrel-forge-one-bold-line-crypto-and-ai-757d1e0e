// One Bold Line: Crypto and AI Predictions for 2027 — make.fun entry (program/v1).
// Deterministic, no network, no randomness, no timestamps, no input.
// Writes exactly one line to /output/entry.txt (gate: 1–200 UTF-8 characters;
// the line below is 128 characters), falling back to ./output/entry.txt
// only when /output is not writable, e.g. local testing outside the sandbox.
// The line: a checkable 2027 call — the first AI that audits its own smart
// contracts prevents a $1 billion hack, and takes its fee in the tokens it saved.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027, the first AI to audit its own smart contracts will prevent a $1 billion hack — and take its fee in the tokens it saved.";

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

writeFileSync(join(outDir(), "entry.txt"), LINE, "utf8");
