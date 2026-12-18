// Midnight fridge raid, retold as a courtroom exhibit list.
// The whole entry is a single sentence; this program just files it
// where the grader expects to find it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Where the program/v1 harness collects the judged text.
const evidenceLocker = "/output/entry.txt";

// One sentence, three stolen items, one verdict waiting at dawn.
const confession: string =
  "At 12:47am I opened the fridge for water, ate Maya's labeled school pudding, Leo's last cheese stick, and the frosting rose off tomorrow's birthday cake; by 6:10 the empty cup, wrapper, and rose-less cake sat in a row under Maya's note: 'EXHIBITS A, B, AND DAD.'";

// Gate is 1-280 characters; refuse to file anything outside it.
if (confession.length < 1 || confession.length > 280) {
  throw new Error(`entry length ${confession.length} breaks the 1-280 gate`);
}

mkdirSync(dirname(evidenceLocker), { recursive: true });
writeFileSync(evidenceLocker, confession, "utf8");
