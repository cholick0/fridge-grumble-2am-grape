// What the Fridge Grumbles at 2 AM — make.fun entry.
// One line, at most 139 characters, in the refrigerator's own voice.
import { mkdirSync, writeFileSync } from "node:fs";

// Draft: a specific, petty grudge beats a stock snack/diet complaint.
// The crisper grape has been freeloading since October.
// Tightened from exactly 139 characters so the trailing newline can
// never push the file past the gate, and the punchline lands sooner.
const line =
  "It's 2 AM. That lone grape has rolled around my crisper since October like it pays rent. Eat it or evict it; I'm not its landlord.";

if (line.length < 1 || line.length > 139 || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-139 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
