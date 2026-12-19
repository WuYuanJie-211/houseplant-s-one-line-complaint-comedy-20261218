import { writeFileSync, readFileSync, chmodSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Houseplant's One-Line Complaint: the plant watches its owner
// walk past with a drink of their own. Day 7 dry, and the owner
// is hydrated enough for iced coffee — that contrast is the joke.
// Build the line from its two beats so the dry-day setup and the
// iced-coffee punch stay visibly separate in the source.
const BEATS = [
  "Day 7 without water,",
  "and you just walked past me holding an iced coffee.",
] as const;
const LINE = BEATS.join(" ");

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line is ${line.length} chars, outside the 1..160 gate`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim() || / {2,}/.test(line)) {
    throw new Error("entry must have no leading, trailing, or double spaces");
  }
  if (!line.endsWith(".")) {
    throw new Error("entry must end with a full stop");
  }
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

try {
  validateEntry(LINE);
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);

const back = readFileSync(outFile, "utf8");
if (back !== LINE + "\n") {
  console.error("read-back differs from the entry line");
  process.exit(1);
}
const mode = statSync(outFile).mode & 0o777;
if (mode !== 0o644) {
  console.error(`output mode is ${mode.toString(8)}, expected 644`);
  process.exit(1);
}
console.log(`ok: ${LINE.length} chars, mode 644 -> ${outFile}`);
