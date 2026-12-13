// One Line to Your Boss You'd Never Send — make.fun entry.
// Writes one specific, unsendable line (at most 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "You renamed my deck final_v7_REAL, presented slide 9 as your idea, then asked why I'm quiet — I'm not quiet, I'm keeping receipts.";

if ([...line].length > 200) {
  throw new Error("line is over 200 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", line + "\n", "utf8");
}
console.log(line);
