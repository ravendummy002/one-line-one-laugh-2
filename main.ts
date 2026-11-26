// One Line, One Laugh — one line, one laugh, about a Wi-Fi
// password that judges its owner. make.fun entry for
// u-deysumbrella-one-line-one-laugh-e0cdcda9.
// Writes the line, one line, to /output/entry.txt.
//
// The line is funny because the password field is the judge:
// it said "incorrect", and the owner has been incorrect ever
// since. The Wi-Fi did not reject the password — it rejected
// the person.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I asked the Wi-Fi for the password. It said 'incorrect'. I have been incorrect ever since.";

const LIMIT = 140;

if (line.length < 1 || line.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters; got ${line.length}`);
}
if (line.trim() === "" || line.includes("\n")) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote /output/entry.txt (${line.length} characters)`);
console.log(line);
