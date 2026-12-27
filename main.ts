import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name).map((byte) => {
  return byte > 64 && byte < 91 || byte > 96 && byte < 123 ? byte ^ 32 : byte;
});
writeFileSync("/output/" + name.replace(".in", ".out"), bytes);
