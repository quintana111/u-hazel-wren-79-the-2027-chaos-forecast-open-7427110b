// The 2027 Chaos Forecast Open — entry writer.
// Writes one locked forecast line (126 chars, no trailing newline) to the
// grader's output path. Stdlib only; no dependencies, no network.
import { mkdirSync, writeFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "March 2027: my card declines at the pharmacy, the cashier sighs, 'Sir, your limit fell to $40 — it does that on Tuesdays now.'";

function resolveOutputPath() {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    const p = resolve(envDir);
    // If the variable points at an existing file, use it directly;
    // otherwise it names the output directory.
    if (existsSync(p) && statSync(p).isFile()) return p;
    return join(p, "entry.txt");
  }
  const envPath = process.env.OUTPUT_PATH;
  if (envPath) return resolve(envPath);
  const arg = process.argv[2];
  if (arg) {
    const p = resolve(arg);
    if (existsSync(p) && statSync(p).isDirectory()) return join(p, "entry.txt");
    return p;
  }
  return "/output/entry.txt";
}

const outPath = resolveOutputPath();
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
