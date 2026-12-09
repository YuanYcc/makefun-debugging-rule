import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence debugging rule, at most 200 characters. The trap is the
// unexplained fix: if you cannot reproduce the bug on demand, you have
// not verified the fix, you have only stopped seeing the symptom.
const line =
  "When a fix works but you can't say why, first revert it and reproduce the bug on demand — an unexplained fix is a second bug with better PR.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
