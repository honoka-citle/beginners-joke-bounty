import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY =
  "I told my computer I needed a break, and now it won't stop sending me KitKat ads. Even my laptop thinks I have a snack problem.";

const OUTPUT_FILE = "entry.txt";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY + "\n", "utf8");
