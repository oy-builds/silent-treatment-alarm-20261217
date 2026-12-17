// One-line excuse writer: the funniest excuse for being late to work.
// Setup (couples therapy with the alarm) pays off in the silent treatment:
// ridiculous, but every boss has met that alarm clock.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry I'm late: my alarm clock and I are in couples therapy, " +
  "and this morning it gave me the silent treatment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
console.log("chars:", [...excuse].length);
