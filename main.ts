import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const file = readdirSync("/input")[0];
const text = readFileSync("/input/" + file, "utf8");
let answer = text
  .split("\n")
  .map((line) => [...line].reverse().join(""))
  .join("\n");
if (text && !text.endsWith("\n")) answer += "\n";

writeFileSync("/output/" + file.replace(/\.in$/, ".out"), answer);
