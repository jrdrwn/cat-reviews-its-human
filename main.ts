import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The kibble arrives on time and the laptop stays warm, but he locks the sunny room, so the 3am zoomies are his fault.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
