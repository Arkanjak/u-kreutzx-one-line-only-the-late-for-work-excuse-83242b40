import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "Sorry I'm late — a goat got into my building's lift, rode to the top floor twice, and charged me for the company.";

async function main(): Promise<void> {
  let outDir = "/output";
  try {
    await mkdir(outDir, { recursive: true });
  } catch {
    outDir = import.meta.dirname;
  }
  await writeFile(join(outDir, "entry.txt"), line, "utf8");
}

await main();
