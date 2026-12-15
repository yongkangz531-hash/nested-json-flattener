import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const file = readdirSync(inDir).find((f) => f.endsWith('.in'));
const rows = JSON.parse(readFileSync(inDir + '/' + file, 'utf8'));

const quoteRe = /[",\n\r]/;
function field(s) {
  return quoteRe.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

const seen = Object.create(null);
const cols = [];
const outRows = [];

function walk(obj, prefix, pairs) {
  for (const k in obj) {
    const v = obj[k];
    const name = prefix ? prefix + '.' + k : k;
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      walk(v, name, pairs);
    } else {
      let idx = seen[name];
      if (idx === undefined) {
        idx = cols.length;
        seen[name] = idx;
        cols.push(name);
      }
      let cell;
      if (v === null) cell = '';
      else if (typeof v === 'string') cell = field(v);
      else if (typeof v === 'object') cell = field(JSON.stringify(v));
      else cell = String(v);
      pairs.push(idx, cell);
    }
  }
}

for (let i = 0; i < rows.length; i++) {
  const pairs = [];
  walk(rows[i], '', pairs);
  outRows.push(pairs);
}

const order = cols.map((_, i) => i).sort((a, b) => (cols[a] < cols[b] ? -1 : 1));
const pos = new Array(cols.length);
const header = new Array(cols.length);
for (let i = 0; i < order.length; i++) {
  pos[order[i]] = i;
  header[i] = field(cols[order[i]]);
}

const parts = [header.join(',')];
const cells = new Array(cols.length).fill('');
for (let i = 0; i < outRows.length; i++) {
  const pairs = outRows[i];
  for (let j = 0; j < pairs.length; j += 2) cells[pos[pairs[j]]] = pairs[j + 1];
  parts.push(cells.join(','));
  for (let j = 0; j < pairs.length; j += 2) cells[pos[pairs[j]]] = '';
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/' + file.slice(0, -3) + '.out', parts.join('\n') + '\n');
