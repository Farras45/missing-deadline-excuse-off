import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I asked my subagent to hit the deadline, it delegated to a smaller model, and the smallest one just invoiced you for the delay.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
