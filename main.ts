import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE_HEAD =
  "Sorry I'm late \u2014 my satnav routed me through a wedding, ";
const EXCUSE_TAIL =
  "I caught the bouquet, and now I'm legally the best man until further notice.";
const EXCUSE = EXCUSE_HEAD + EXCUSE_TAIL;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
