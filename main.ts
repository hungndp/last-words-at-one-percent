// Last Words at One Percent — the last words of a phone battery at 1%
// to its owner before the screen goes black.
// The line: one mechanism (the battery stretched its final percent),
// one incident (it dies the second the worst text goes out), twist
// word last ("landlord").
// Draft check: speaker is the battery itself ("I stretched", "I died")
// talking to its owner ("you"); second party "you" + precise number
// ("ninety minutes") + escalation (ninety minutes on 1% -> death at
// the exact second of the send). 99 chars, inside the 1-200 gate.
// Gemini Layer 1 (3 rounds): v1 warnings-list FIX-FIRST (diagnosing,
// weak punch, ex trope) -> v2 red-blink FIX-FIRST (trope, vague time)
// -> v3 SUBMIT 10/8/9/10/9. The "u up?" to the landlord is the
// social disaster the death interrupts; the twist word lands last.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SETUP = "I stretched one percent for ninety minutes,";
const PUNCH = "then died the second you sent 'u up?' to your landlord.";
const LINE = `${SETUP} ${PUNCH}`;

// Gate from RULES.txt: /output/entry.txt, UTF-8, 1-200 characters.
const MAX_CHARS = 200;

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function gateCheck(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`line fails the gate: ${text.length} chars (need 1-${MAX_CHARS})`);
  }
  // Criterion 4: the line must stand alone as one line of plain text —
  // no second line, no caption, no stage direction hiding in the file.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line fails the brief: more than one line");
  }
}

function writeEntry(dir: string, text: string): void {
  // uid-65534-safe: create the dir, clear only its CONTENTS, never the dir.
  mkdirSync(dir, { recursive: true });
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
  gateCheck(text);
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

function main(): void {
  // One sentence, no trailing newline: the file holds exactly the line,
  // so the gate counts the line and nothing else.
  const dir = outputDir();
  // Self-check before writing: the line must pass the gate on every run,
  // not just when the author remembers to count.
  gateCheck(LINE);
  writeEntry(dir, LINE);
  // Read-back: the written file must be byte-identical to the line.
  const back = readFileSync(join(dir, "entry.txt"), "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt differs from the line");
  }
}

main();
