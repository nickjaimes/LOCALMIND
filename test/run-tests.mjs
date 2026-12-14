import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const QACore = require(path.join(root, 'qa-core.js'));
const files = [['samples/home-disaster-preparedness-guide.txt','Home Disaster Preparedness Guide'],['samples/quenne-fleet-note.md','QUENNE Fleet Note'],['samples/healthy-meals-note.txt','Healthy Meals Note']];
const docs = files.map(([f,title])=>({id:f,title,text:fs.readFileSync(path.join(root,f),'utf8')}));
const index = QACore.buildIndex(docs);
const cases = [
 {q:'What should be in a go-bag?', expect:'Home Disaster Preparedness Guide', kw:['go-bag','water']},
 {q:'What should I do during an earthquake?', expect:'Home Disaster Preparedness Guide', kw:['earthquake']},
 {q:'Where is the nearest evacuation shelter?', expect:'Home Disaster Preparedness Guide', kw:['evacuation','shelter']},
 {q:'What is SAFEWAY GUARDIAN?', expect:'QUENNE Fleet Note', kw:['safeway guardian']},
 {q:'What does a balanced plate contain?', expect:'Healthy Meals Note', kw:['vegetables','protein']},
 {q:'What is a light evening meal with grilled fish?', expect:'Healthy Meals Note', kw:['fish']},
];
let pass=0;
for(const c of cases){
  const res = QACore.search(index, c.q, 2);
  const topTitles = res.map(r=>r.title);
  const rankOk = topTitles.includes(c.expect);
  const text = (res[0]?.text||'').toLowerCase();
  const kwOk = c.kw.every(k=> res.some(r=>r.text.toLowerCase().includes(k.toLowerCase())));
  const ok = rankOk && kwOk;
  if(ok) pass++;
  console.log(`${ok?'PASS':'FAIL'} | ${c.q} | top: ${topTitles.join(' / ')||'none'} | keywords: ${c.kw.join(',')}`);
}
console.log(`RESULT: ${pass}/${cases.length} passed`);
process.exit(pass===cases.length?0:1);
