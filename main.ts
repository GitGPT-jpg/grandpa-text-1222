// Grandpa's Funniest One-Liner: writes one grandpa text (<= 200 chars) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OPENER = "Your grandma hid my cookies 'for my health,' so I've hidden her reading glasses 'for her eyesight.' ";

const PUNCH = 'We are officially at war. Send reinforcements (the good biscuits).';

const line = OPENER + PUNCH;

/** Self-check against the bounty caps: one line, 1-200 characters, grandpa voice intact. */
function validate(text: string): void {
  if (text.length < 1 || text.length > 200) throw new Error(`line is ${text.length} chars, cap is 200`);
  if (text.includes('\n')) throw new Error('line must be a single line');
  if (!/grandma/i.test(text) || !/cookies/i.test(text)) throw new Error('line lost its grandpa markers');
  if (!/war/i.test(text)) throw new Error('the cookie war must be declared');
  if (!/biscuits/i.test(text)) throw new Error('reinforcements must be requested');
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length < 10) throw new Error('line too thin to sound like grandpa');
}
validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line + '\n', 'utf8');
