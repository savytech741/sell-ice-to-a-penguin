import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells ice to a penguin. The line itself is the whole entry:
// it must be 1-199 characters, on subject, funny, convincing and original.
const LINE =
  "You've spent your life standing on free samples — this cube is single-origin glacier ice, deeded in your name, with a pedigree and a tiny umbrella. First one's on the house. The house is melting.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
