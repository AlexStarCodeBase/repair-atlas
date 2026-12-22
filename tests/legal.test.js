// The disclaimer must say the same things in both languages and both categories, and must not claim a review that never happened.
const fs = require('fs'), path = require('path'), assert = require('assert');
const src = fs.readFileSync(path.join(__dirname, '../app/app.js'), 'utf8');
const all = key => [...src.matchAll(new RegExp(`\\b${key}: '((?:\\\\.|[^'\\\\])*)'`, 'g'))].map(m => m[1]);
const zh = s => /[一-龥]/.test(s);

const legal = all('legal');
assert.strictEqual(legal.length, 4, 'one disclaimer per language and category');
for (const s of legal) {
  const need = zh(s) ? [/知识库/, /来源/, /仅供参考/, /不是专业维修建议/, /风险由你自行承担/, /手册为准/, /没有把握就找专业人员/]
    : [/knowledge base/, /sources/, /information only/, /not professional repair advice/, /own risk/, /manual/, /If unsure, use a professional/];
  for (const re of need) assert(re.test(s), `${re} missing: ${s}`);
}
const notes = [...legal, ...all('legal2'), ...all('srcn')];
for (const s of notes) assert(!/审核|专家|技师确认|reviewed|approved|expert|certified/i.test(s), `review claim: ${s}`);
const web = all('webn');
assert.strictEqual(web.length, 4);
for (const s of web) assert(/未经核实|not verified/.test(s), `web results must stay marked as not verified: ${s}`);
console.log('legal ok');
