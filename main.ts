import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const bio =
  "Professional dust-bunny hunter, amateur romantic. I'll map your whole apartment on night one and still pretend I don't know where your charger lives.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, bio, "utf8");
