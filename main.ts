import { mkdirSync, writeFileSync } from "node:fs";

// One line to my past self, moments before the trade that still hurts.
// Sharpened on revision: name the exact tap to stop, quote the flawed
// reasoning ("can't drop again"), and keep the concrete cost — the
// liquidation price, the 11 minutes, the noodles, the rent money.
const line =
  "Don't tap Long, past me: that 50x SOL trade you're opening at 2:47 a.m. because it 'can't drop again' liquidates at $118.40 in 11 minutes, while you're making instant noodles, and eats your $847 rent money.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validate(line);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} characters to /output/entry.txt`);
