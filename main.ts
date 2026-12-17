import { writeFileSync, readFileSync, chmodSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Houseplant's One-Line Complaint: the plant texts its owner.
// Seven days dry, and the one housemate who never worries
// about anyone has started worrying — that is the complaint.
const LINE =
  "Seven days without water, so I'm texting you myself: I'm wilting, I'm parched, and even the cactus, who never checks on anyone, just asked if I'm okay.";

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";

// Gate: 1..160 characters, exactly one line. Refuse to emit
// anything outside the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} chars, outside the 1..160 gate`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error("entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
// The grader reads as another identity; a strict umask would
// leave this 0600, so force world-readable and verify it stuck.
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
