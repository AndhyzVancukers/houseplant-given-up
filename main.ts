// One Line From a Houseplant That Has Given Up (Node 22, stdlib only).
// The plant speaks once, writes that single line to entry.txt in the
// output directory the grader provides, and refuses anything longer
// than the 160-character gate or split across lines.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Sharper final line: the cactus comparison lands the neglect joke
// without explaining it, and stays comfortably inside the gate.
const line =
  "Tell the cactus I said congratulations — apparently being ignored was the whole care plan all along.";

if (line.length < 1 || line.length > 160 || line.includes('\n')) {
  throw new Error(`expected one line of 1-160 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
console.log(`houseplant has spoken (${line.length} characters)`);
