import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outPath = "/output/entry.txt";
const entry = "3:12am. Kettle won't quit. I'm on cold night duty, guarding your leftovers. Drop by?";

function main(): void {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${entry}\n`, "utf8");
}

main();
