// One Packet, One Genius Upgrade
// Entry: a single vivid sentence naming one real upgrade for instant noodles.
// The program writes that sentence to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Brown a knob of butter until it smells of toasted hazelnuts, whisk in a spoon of white miso, and toss the noodles in the hot, nutty glaze until every strand gleams.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
