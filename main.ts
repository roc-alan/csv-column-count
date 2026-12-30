import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name);
const counts: number[] = [];
let fields = 1;
let insideQuotes = false;

const length = bytes.length;
for (let index = 0; index < length; index++) {
  const byte = bytes[index];
  if (byte === 10) {
    counts.push(fields);
    fields = 1;
    insideQuotes = false;
  } else if (byte === 34) {
    if (insideQuotes && bytes[index + 1] === 34) {
      index++;
    } else {
      insideQuotes = !insideQuotes;
    }
  } else if (byte === 44 && !insideQuotes) {
    fields++;
  }
}

writeFileSync(
  "/output/" + name.replace(/\.in$/, ".out"),
  counts.length === 0 ? "" : counts.join("\n") + "\n",
);
