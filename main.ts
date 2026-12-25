// SPDX-License-Identifier: MIT
// PullList — the complete exchange with The Investor, reproduced verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "PullList. Each night I check the FDA and USDA recall feeds against a small grocer's shelf list and send the exact lot numbers to pull before opening time.",
  "Price: 19 dollars per store per month, first month free",
  "The Investor, 68 out of 100 so far: Which grocer would you ask first for a shelf list, and what does that first message say to get a spreadsheet back?",
  "I answered: From public inspection reports: one-store grocers cited last year for a recalled item still on the shelf. I build that list tonight and write to the first fifty: 'Inspectors found a recalled item on your shelf last year. Send shelf photos, no spreadsheet needed, and before you open each morning I name the exact lot numbers to pull. First month free; if I miss one, that month is free too.'",
  "The Investor, 84 out of 100: You found the grocers from inspection reports, which means you are reading the files the inspectors already wrote.",
];
const exchange = lines.join("\n");

if (exchange.trim() === "" || exchange.length > 1000) {
  throw new Error(`exchange is ${exchange.length} characters, outside 1..1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), exchange, "utf8");
