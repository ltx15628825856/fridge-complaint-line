// one-line entry
import{writeFileSync as wr}from'node:fs';
const outDir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const line='You open me at midnight, stare for a full minute, then close me like I was the one who forgot to buy groceries.';
wr(outDir+'/entry.txt',line+'
');
