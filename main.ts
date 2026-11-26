// Office Artifacts: a museum placard for an ordinary office object, read as an ancient find.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = 'Ceremonial vessel, ceramic, Open-Plan Period (c. 2019). Inscribed WORLD\'S BEST BOSS. Residue analysis suggests it was bought by the boss. Gift of the Finance Dept.';
if ([...line].length > 180) throw new Error('entry is over 180 characters');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
