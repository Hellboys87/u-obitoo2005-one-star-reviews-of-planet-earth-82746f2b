// Writes a one-star review of Planet Earth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = "/output";
const review =
  "Great graphics, terrible admin: the tutorial is just childhood, breathing is taxed, and death is permadeath with no respawn.";

const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, review, "utf8");
