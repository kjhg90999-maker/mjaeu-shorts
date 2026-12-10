// usage: node gen_lines.js N  -> voice/lines_N.py (ep{N}.js 의 SUBS[v] + CARDV 에서 생성)
const fs = require('fs'); const N = process.argv[2];
const src = fs.readFileSync(`/home/claude/eps/src/ep${N}.js`, 'utf8');
const a = src.indexOf('SUBS = ['); const b = src.indexOf('\n];', a) + 3;
let SUBS; eval('SUBS = ' + src.slice(a + 7, b - 1));
const cm = src.match(/CARDV\s*=\s*(\[[^\]]*\]);/); const CARDV = eval(cm[1]);
const clean = s => s.replace(/\[\[|\]\]/g, '').replace(/\n/g, ' ');
const q = s => "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const rows = []; let i = 1; const id = () => 'l' + String(i++).padStart(2, '0');
for (const s of SUBS) { if (!s.v) continue; const t = clean(s.txt); rows.push(`    (${q(id())}, ${s.t0.toFixed(2)}, ${s.t1.toFixed(2)}, ${q(s.v)}, ${q(t)}, ${q(s.rd ? s.rd : t)}),`); }
const win = [[51.05, 52.45], [52.55, 54.15], [54.25, 55.55]];
CARDV.forEach((t, k) => rows.push(`    (${q(id())}, ${win[k][0].toFixed(2)}, ${win[k][1].toFixed(2)}, 'N', ${q(t)}, ${q(t + '.')}),`));
const l1 = id(), l2 = id();
rows.push(`    (${q(l1)}, 55.80, 56.95, 'H', '금일 생존 보고 완료.', '금일 생존 보고 완료.'),`);
rows.push(`    (${q(l2)}, 57.05, 58.10, 'H', '퇴근은… 내일.', '퇴근은 내일.'),`);
const out = `L = [\n${rows.join('\n')}\n]\nFORCE = {${q(l2)}: (1.0, 40, '퇴근은내일'), ${q(l1)}: (1.15, 32, '금일생존보고완료')}\nREF = {}\n`;
fs.writeFileSync(`/home/claude/eps/voice/lines_${N}.py`, out); console.log(out);
