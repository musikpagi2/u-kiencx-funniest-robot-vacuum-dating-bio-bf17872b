import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

/**
 * The champion dating bio for the robot vacuum: a professional
 * dust-bunny hunter and amateur romantic, in exactly 149 characters.
 */
const CHAMPION_BIO =
  "Professional dust-bunny hunter, amateur romantic. I'll map your whole apartment on night one and still pretend I don't know where your charger lives.";

function writeEntry(directory: string, filename: string, text: string): string {
  mkdirSync(directory, { recursive: true });
  const target = join(directory, filename);
  writeFileSync(target, text, "utf8");
  return target;
}

writeEntry(OUTPUT_DIR, ENTRY_FILE, CHAMPION_BIO);
