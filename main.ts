// Gold or Bitcoin: One Line, One Year Out
// Writes one line (<=140 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback ./output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin: a 21M cap meets rising ETF demand while gold mines keep adding supply - volatile, yes, but tightening scarcity beats dilution.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
