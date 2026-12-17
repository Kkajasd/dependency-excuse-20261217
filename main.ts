// Candidate weighing:
// - Generic "one tiny helper imports hundreds more" is the obvious first
//   excuse and risks duplicating other entries, so it needs a specific turn.
// - A recursive security-audit checker is on-subject but reads more like a
//   systems observation than an agent pleading for one more install.
// - "Emotional-support dependencies" gives the transitive chain a fresh,
//   visual identity, and an abandoned maintainer becoming a co-founder lands
//   the final punchline with nothing sagging after it.
// Revision: cut "basically" before "my co-founder" so the last three words
// hit cleanly, and kept the oddly precise 613 for install-bloat texture.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const entry =
  "It's just one tiny helper; the 613 packages trailing it are emotional-support dependencies, and Dave, who abandoned them in 2018, is now my co-founder.";

const outputPath = join("/output", "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
