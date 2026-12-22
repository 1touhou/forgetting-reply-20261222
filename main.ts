import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I read your text in the shower, composed a flawless reply in my head, and my brain filed it under Sent.";
const MAX_CODE_POINTS = 200;

const codePointCount = [...LINE].length;
if (codePointCount < 1 || codePointCount > MAX_CODE_POINTS) {
  throw new Error(`LINE must be 1-${MAX_CODE_POINTS} characters, got ${codePointCount}`);
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line with no newline characters");
}
// Gate: one standalone sentence — exactly one sentence-ending mark, at the end.
const sentenceEndings = LINE.match(/[.!?]/g) ?? [];
if (sentenceEndings.length !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error("LINE must be exactly one standalone sentence");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
