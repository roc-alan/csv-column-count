// CSV column count: fields per line = commas outside double quotes + 1.
// Single byte scan; a quote toggles the in-quotes flag, LF ends a line.
const fs = require('node:fs');
const path = require('node:path');

const inDir = '/input';
const name = fs.readdirSync(inDir).find((n) => n.endsWith('.in'));
const buf = fs.readFileSync(path.join(inDir, name));

let inQuotes = false;
let commas = 0; // commas seen outside quotes on the current line
let out = '';
let chunk = [];
for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if (b === 34) inQuotes = !inQuotes;
  else if (b === 44 && !inQuotes) commas++;
  else if (b === 10) {
    chunk.push(commas + 1);
    commas = 0;
    inQuotes = false;
    if (chunk.length === 8192) { out += chunk.join('\n') + '\n'; chunk = []; }
  }
}
if (chunk.length) out += chunk.join('\n') + '\n';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.replace(/\.in$/, '.out'), out);
