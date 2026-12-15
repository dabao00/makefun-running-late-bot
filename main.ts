import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const entry =
  "Sorry I'm late — my robot vacuum ate a sock, declared independence, and barricaded itself under the couch with my left shoe.";

function validate(line: string): void {
  if (line.length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(`Entry is ${line.length} chars; limit is ${MAX_CHARS}.`);
  }
  if (line !== line.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  if (/[\n\r\t]/.test(line)) {
    throw new Error("Entry must be a single line without tabs.");
  }
  // Revision guard: reject control characters and doubled spaces so the
  // submitted line stays exactly the clean single line that was reviewed.
  if (/[\u0000-\u001f\u007f]| {2}/.test(line)) {
    throw new Error("Entry must not contain control characters or double spaces.");
  }
}

try {
  validate(entry);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length}-char entry to ${join(outputDir, "entry.txt")}`);
