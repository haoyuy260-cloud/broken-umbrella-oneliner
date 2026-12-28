const fs = require("node:fs");
const path = require("node:path");

const line =
  "I carried you through a hundred drizzles, but that gust snapped my one bad rib over the deepest puddle.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(path.resolve(outputDir), "entry.txt");
fs.writeFileSync(outputPath, line + "\n", { mode: 0o644 });
fs.chmodSync(outputPath, 0o644);
