// The Honest Excuse — writes one line to entry.txt.
// Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The confession turns on the last detail: the speaker knew Daniel was
// away all along — they even bought the baby gift — yet kept waiting
// for his numbers instead of asking who was covering for him.
const excuse =
  "Sorry it's late — it's done now, but I kept waiting for Daniel's numbers, even though he's been on paternity leave since October and I bought the tiny socks.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
