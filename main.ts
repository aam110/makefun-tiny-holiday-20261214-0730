import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Thank-You, Late Day — a tiny holiday for the gratitude that took years
// to send. The whole entry is one line (103 characters, gate is 140),
// written exactly as the judge will read it.
const holiday =
  "Thank-You, Late Day — send the thank-you you owed someone years ago; late gratitude still arrives warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday + "\n", "utf8");
