import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PITCH =
  'A produce bag that exhales one warm breath onto its seam the moment you tear it off the roll, so you never have to lick your finger in front of the mushrooms.';

// The gate: UTF-8 text of 1 to 220 characters, not only white space. Hold the
// pitch to it here so a bad edit can never ship an invalid entry, and keep it
// ASCII so its bytes and its characters are the same number.
const chars = [...PITCH].length;
const bytes = Buffer.byteLength(PITCH, 'utf8');
if (chars < 1 || chars > 220 || bytes !== chars || PITCH.trim() === '') {
  throw new Error(`the pitch breaks the gate: ${chars} chars, ${bytes} bytes`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), PITCH, 'utf8');
