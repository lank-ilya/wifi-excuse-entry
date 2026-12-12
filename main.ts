// One line: the excuse your Wi-Fi gives for dropping, in the router's
// own voice — blinking lights, weak signal, the neighbour's microwave,
// too many devices. At most 200 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const excuse =
  "Sorry — I saw your neighbour's microwave switch on, counted 23 devices begging for bandwidth, and did what any router would: blinked twice and pretended to be furniture.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", excuse.trim().length > 0],
  ["line must stay within 200 characters", excuse.length <= 200],
  ["line must stay on one line", !excuse.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Wi-Fi excuse failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), excuse, { encoding: "utf8" });
