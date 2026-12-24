// Every step of every model needs a drawing, and the drawing must agree with the words, above all where safety is concerned.
const X = require('../app/pics.js'), C = require('../app/kb.js'), A = require('../app/cars-kb.js'); require('../app/pod-pics.js'); require('../app/cars-models.js');
// Words that forbid something, and the drawings that would show it being done.
const FORBID = [[/不要换到没有/, ['strip', 'plugin', 'off']], [/不要用最冷/, ['defrost', 'ac', 'vent']], [/不要(再)?(开|启动|上路)([，。、]|$)/, ['fan', 'obd', 'drive', 'ignition', 'jumprun', 'gear', 'fobstart']], [/不要再通电/, ['plugin', 'strip', 'switch']], [/不要用针/, ['nozzle', 'spray']], [/不要开引擎盖/, ['frunk', 'latch', 'lever', 'hoodcool']], [/^不要.*除垢剂/, ['descale', 'container', 'vinegar']], [/汽油味.*(不要|联系救援)/, ['obd', 'gascap', 'warnlamp', 'drive']], [/不要混用/, ['refill']], [/不要打开副水箱盖/, ['reserve', 'refill']], [/^[^。]*不要自己补/, ['sealant', 'swap']]];
let n = 0, bad = 0; const no = (...a) => { bad++; console.log('FAIL', ...a); }, seen = new Set();
for (const [cat, K] of [['coffee', C], ['car', A]]) for (const m of [null, ...K.MODELS]) for (const e of K.kbFor(m && m.id)) for (const s of e.zh[2]) {
  n++; const k = X.pick(s, e.id, cat); if (!k || !X.D[k]) { no(m && m.id, e.id, 'no drawing:', k, s); continue; }
  const v = X.draw(k, s); if (/undefined|NaN/.test(v) || v.length < 120) no(k, 'broken drawing for', s); seen.add(k);
  // A drawing must never show what the words forbid.
  if (/不要熄火/.test(s) && ['ignition', 'allout'].includes(k)) no('shows switching off', s);
  if (/不用拔电/.test(s) && k === 'off') no('shows unplugging', s);
  if (cat === 'coffee' && /不要自己(除垢|把除垢剂)|不要把除垢剂/.test(s) && k !== 'nodescale') no('shows descaling', k, s);
  if (/^黑线/.test(s) && k !== 'jumpblack' || /^红线/.test(s) && k !== 'jumpred') no('wrong cable', k, s);
  for (const [re, ks] of FORBID) if (re.test(s) && ks.includes(k)) no('shows what the words forbid', k, s);
  if (/先接救援|一头接救援电瓶的正极（\+），另一头接你/.test(s) && k === 'jumpred' && v === X.draw(k, '先接你车的正极')) no('cable order', s);
  if (/箭头朝下/.test(s) && v.includes('>UP<')) no('arrow points the wrong way', s);
  if (/雨刮/.test(s) && k === 'rotate') no('tires for wipers', s);
  const w = m ? X.draw(k, s, m) : v; if (/undefined|NaN/.test(w)) no(m.id, k, 'broken drawing for', s);
  // Numbers and orders in a drawing are the ones in the words.
  if (k === 'oiladd' && new Set(s.match(/\d+W-\d+/g)).size < 4) for (const x of s.match(/\d+W-\d+/g) || []) if (!/临时可用|没有时可临时用|买不到时可临时用/.test(s) && !v.includes(x)) no('leaves out an oil grade', x, s);
  if (k === 'pressure') for (const [, x] of s.matchAll(/(\d+(?:\.\d+)?(?:–\d+(?:\.\d+)?)?) bar/g)) if (!v.includes(x + ' bar')) no('another pressure', x, s);
  // As many wheel nuts as the model has, each numbered once. Without a model the number is not known, and the drawing must not claim one.
  if (k === 'star') { const got = (w.match(/>[1-9]</g) || []).sort().join('').replace(/\D/g, ''); if (got !== '123456'.slice(0, m && m.lugs || 2) || !(m && m.lugs) !== w.includes('>?<')) no(m && m.id, 'wrong number of wheel nuts', got, s); }
  if (/对角顺序/.test(s) && /拧/.test(s) && !(m && m.lugs) || /按你车上实际的数目/.test(s) && m && m.lugs) no(m && m.id, 'order for a number of nuts nobody looked up', s);
  if (k === 'jumpoff' && /先拆.*然后(拆)?你车/.test(s) && v === X.draw(k, '按相反顺序拆线')) no('cables come off in another order', s);
  if (k === 'wait' && /预热好|不再闪|热好/.test(s) && v === X.draw(k, '放凉')) no('cooling down for warming up', s);
  if (/^不要打开热/.test(s) && k !== 'hotcap') no('hot cap not crossed out', k, s);
}
const IS = [['coffee', 'trip', '不要换到没有漏电保护的插座上继续用。把以上现象告诉维修人员。', 'badsocket'], ['car', 'overheat', '漏水、风扇不转或再次过热，不要再开，叫拖车。', 'tow'], ['car', 'foggy', '很潮湿的天气不要用最冷的风对着玻璃吹，外侧会起雾。', 'nocold'], ['car', 'gascap', '故障灯开几天后仍亮，读取故障码。车内外持续有汽油味，不要开，联系救援。', 'fumes'], ['coffee', 'channel', '看粉碗：“crema perfetta”粉碗必须配专用的喷嘴配件使用。', 'attach'], ['car', 'brakelight', '确认驻车制动已完全松开。', 'brakeoff'], ['car', 'shift', '仍不行，拉紧驻车制动，关闭车辆。', 'handbrake'], ['car', 'flat', '车轮还在地上时，把每颗螺母拧松约一圈，先不要取下。', 'loosen'], ['car', 'flat', '车轮还在地上时，把每颗螺母拧松一到两圈，先不要取下。', 'loosen'], ['car', 'flat', '车轮还在地上时，把每颗螺栓拧松半圈到一圈，先不要取下。', 'loosen'], ['car', 'flat', '放下车，按对角顺序分两三轮拧紧到 108 N·m。', 'star'], ['car', 'leaks', '有汽油味：不要启动，远离火源，联系救援。', 'fumes'], ['car', 'overheat', '看到蒸汽：立刻熄火，离车头远一点，等蒸汽完全消失再开引擎盖。', 'steamhood'], ['car', 'acwarm', '看车头前面的散热网有没有被树叶、塑料袋挡住。', 'grille'], ['coffee', 'groupdrip', '取手柄时有压力喷出，先停用。下次等压力完全释放后再慢慢取下。', 'nolock'], ['coffee', 'fast', '把研磨调细一点。', 'finer'], ['coffee', 'slow', '把研磨调粗一点，再计时。', 'coarser'], ['coffee', 'nopower', '仍然没反应，或闻到焦味、电线发热，立即拔电并送修。', 'off']];
for (const [c, id, s, k] of IS) { n++; const g = X.pick(s, id, c); if (g !== k) no(s, 'want', k, 'got', g); }
for (const m of A.MODELS) { n++; if (![5, 6].includes(m.lugs)) no(m.id, 'number of wheel nuts not looked up'); }
// On a dipstick the upper mark is the one nearer the handle.
n++; { const d = X.draw('dip', ''), at = w => +new RegExp('x="(\\d+)"[^>]*>' + w + '<').exec(d)[1], grip = +/<circle cx="(\d+)"/.exec(d)[1]; if (Math.abs(at('MAX') - grip) > Math.abs(at('MIN') - grip)) no('dipstick marks the wrong way round'); }
for (const r of X.R) { n++; if (!X.D[r[1]]) no('rule names a missing drawing', r[1]); }
console.log(n + ' checks, ' + seen.size + ' drawings in use, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
