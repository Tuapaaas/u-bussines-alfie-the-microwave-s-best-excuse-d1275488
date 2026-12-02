import { mkdirSync, writeFileSync } from "node:fs";

// The microwave's best excuse: deadpan, first person, one specific detail.
// The magnetron — the part that actually heats — called in sick, so the
// turntable keeps spinning purely to look busy. One sentence, kitchen-clean.
const line =
  "My magnetron called in sick, so I'm spinning your leftovers to look busy.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
