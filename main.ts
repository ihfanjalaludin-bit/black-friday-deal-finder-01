// Bargain Beacon — the hand-in program for black-friday-deal-finder-01.
//
// The site lives in app/ beside this file: plain static files (index.html,
// style.css, data.js, filters.js, render.js, app.js) with no build step and
// no network request at runtime. This program copies app/ and screenshots/
// into the output directory and writes dossier.json there with the vendored
// make.fun library, which is the summary the judge reads. vendor/ stays
// exactly as the kit shipped it.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const appDir = join(rootDir, "app");
const shotsDir = join(rootDir, "screenshots");

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, "app"), { recursive: true });

const outShots = join(outputDir, "screenshots");
mkdirSync(outShots, { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, outShots, { recursive: true });
}

// The gate's caps, as the kit's reference/gate.json states them: at most
// 4 screenshots of 256 KiB each, app/ at most 993 files and 16 MiB, and the
// dossier text capped at 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);
