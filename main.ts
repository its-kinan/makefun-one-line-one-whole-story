// One Line, One Whole Story — program/v1 entry.
// Writes one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no Date.now(), no randomness, no timestamps
// or paths in the output. The line is a fixed string, chosen in-session
// from seven fresh candidates and calibrated pairwise against the
// judge-kit top-decile set (see CANDIDATES.md in the bounty folder).
//
// Revision: cut "anymore" — it earns nothing, since "until a boy
// brought in boots" already marks the change (criterion 4, economy).
// 145 chars now, same beats: Tomas, the boots, the name in his own
// hand, forty years gone. The ending still closes the circle.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Tomas mended shoes nobody wore, until a boy brought in boots with his father's name inside — Tomas's own name, in his own hand, forty years gone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
