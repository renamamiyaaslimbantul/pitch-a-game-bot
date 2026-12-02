import fs from 'node:fs';
import path from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outDir, { recursive: true, mode: 0o755 });
const line = 'You are a rogue Roomba in a haunted IKEA after closing, vacuuming cursed meatballs to upgrade your bumper before the showroom mannequins wake up.\n';
fs.writeFileSync(path.join(outDir, 'entry.txt'), line, { encoding: 'utf8', mode: 0o644 });
