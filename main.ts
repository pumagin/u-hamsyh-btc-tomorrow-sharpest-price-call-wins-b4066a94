// BTC Tomorrow: Sharpest Price Call Wins
// Writes a single sharp BTC call for tomorrow (2026-12-09) to entry.txt.
//
// Grounding (live market context at build time, 2026-12-08 ~07:57 +07):
//   BTC $46,947, +1.36% over the last 24h (CoinGecko).
// The grader sandbox has no network, so the call below is fixed at build
// time from that live price — it is not fetched at run time.
// Thesis: long. The reclaim of $46,000 is being defended and momentum from
// today's +1.4% push carries into a breakout above $47,500, targeting
// $48,500. Dead on a daily close below $46,000.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

const CALL =
  "BTC climbs to $48,500 tomorrow as buyers defending the $46,000 reclaim carry today's 1.4% gain through $47,500. The call is dead on a daily close below $46,000.";

// Gate: the entry must be 1-400 UTF-8 characters, not only white space.
if (CALL.length < 1 || CALL.length > 400 || !CALL.trim()) {
  throw new Error(`Call is ${CALL.length} chars; must be 1-400 non-blank chars.`);
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (!env) return join(ROOT, "out");
  if (isAbsolute(env)) return env;
  return resolve(ROOT, env);
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), CALL + "\n", "utf8");
console.log(`Wrote ${CALL.length} chars to ${join(dir, "entry.txt")}`);
