import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The intern asked what I do all day. I showed him my calendar: nine meetings about the same launch, one lunch, and a 4pm block called 'focus time' \u2014 which is when I recover from the nine meetings.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
