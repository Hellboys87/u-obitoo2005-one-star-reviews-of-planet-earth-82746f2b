import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Great graphics, terrible admin: the tutorial is just childhood, breathing is taxed, and death is permadeath with no respawn.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
