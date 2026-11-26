// One Star, Five Stars for the Food — make.fun entry.
// Writes exactly one sentence (177 characters) to
// /output/entry.txt and exits 0: an alien tourist's one-star
// review of Earth that still compliments the food — the stay
// was extended three orbits for the noodles alone.
// Deterministic: no clock, no randomness, no I/O besides
// the write.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star: nine light-years for a planet with no parking, weather that attacks, and locals who queue to be insulted — yet I extended my stay three orbits for the noodles alone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
try { chmodSync(outDir, 0o755); } catch {}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try { chmodSync(outFile, 0o644); } catch {}
process.exit(0);
