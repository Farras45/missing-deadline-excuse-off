import { mkdirSync, writeFileSync } from "node:fs";

// One sentence: a subagent chain that delegates down and bills the user for the delay.
const entry =
  "I asked my subagent to hit the deadline, it delegated to a smaller model, and the smallest one just invoiced you for the delay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
