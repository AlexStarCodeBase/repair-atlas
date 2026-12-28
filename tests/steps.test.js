// The step view only rearranges words: nothing may be lost, and every step needs a picture and a real part.
const S = require('../app/steps.js'), C = require('../app/kb.js'), A = require('../app/cars-kb.js'); require('../app/pod-pics.js'); require('../app/cars-models.js');
let n = 0, bad = 0; const no = (...a) => { bad++; console.log('FAIL', ...a); };
for (const [cat, K] of [['coffee', C], ['car', A]]) for (const m of [null, ...K.MODELS]) for (const e of K.kbFor(m && m.id)) {
  n++; if (e.zh[2].length !== e.en[2].length) no(e.id, 'step count differs between languages');
  for (const L of ['zh', 'en']) for (const s of [e[L][1], ...e[L][2]]) { n++; if (S.cut(s).map(r => r.all).join('').replace(/\s/g, '') !== s.replace(/\s/g, '')) no(e.id, L, 'words lost:', s); for (const r of S.cut(s)) if (!r.text) no(e.id, L, 'empty row:', s); }
  for (const s of e.zh[2]) { n++; if (!S.ICON[S.icon(s)]) no('no picture', s); if (/立即停用|停止使用|不要再(开|启动|通电)|立刻熄火|叫拖车/.test(s) && !['stop', 'ban', 'call', 'off'].includes(S.icon(s))) no('safety step with a harmless picture', S.icon(s), s); const p = S.part(s, cat, K.partsOf(m), e.parts); if ({ airfilter: 'cabin', cabinfilter: 'airfilter' }[e.id] === p) no(m && m.id, e.id, 'lights up the other filter:', s); if (p && !K.PARTS[p]) no('unknown part', p, s); }
}
const IS = [['拔掉电源，等一分钟后再插上开机。', 'off'], ['不要再启动，叫拖车。', 'ban'], ['仍然没反应，请送修。', 'call'], ['低沉的金属摩擦声，说明刹车片可能磨光了。', 'listen'], ['马上找安全的地方停车，立刻熄火。', 'stop'], ['一开机就跳、每次都跳，或换一个漏电保护插座也跳，立即停用。机器内部可能漏电。', 'stop'], ['水箱和接水盘都没问题，就是内部漏水。不要再通电，请送修。机器受过冻的话要一并说明，锅炉可能裂了。', 'ban'], ['可能有水垢。这台机器不要自己除垢，请联系经销商或维修点检查。', 'ban'], ['刹车灯全都不亮时不要上路，后车看不到你减速。', 'ban'], ['家里的插座或插头发烫、变色，马上停用，请电工检查。', 'stop'], ['几天内又降低，或看到彩色液体滴落，请送修。', 'call'], ['仍然很响，联系厂家，不要继续用。', 'ban']];
for (const [s, k] of IS) { n++; if (S.icon(s) !== k) no(s, 'want', k, 'got', S.icon(s)); }
const PART = [['car', '记住正负极朝向，装入钥匙的新电池。', 'key'], ['coffee', '关机、拔电并完全放凉，再检查密封圈。', 'gasket'], ['car', '用手把螺母拧到贴合。', 'tire']];
for (const [c, s, p] of PART) { n++; const K = c === 'car' ? A : C, g = S.part(s, c, K.partsOf(null)); if (g !== p) no(s, 'want', p, 'got', g); }
for (const [s, own] of [['松开卡扣或螺丝，抬起盖子，取出滤芯。', 'airfilter'], ['打开滤芯盖，取出旧滤芯。', 'cabin'], ['用湿布加玻璃水擦干净挡风玻璃和胶条。', 'wiper'], ['轻轻放回，喷玻璃水试刮一次。', 'wiper'], ['松开滤芯盖的锁扣，拉出滤芯盒。', 'cabin']]) { n++; const g = S.part(s, 'car', A.partsOf(null), [own]); if (g !== own) no(s, 'want', own, 'got', g); }
for (const [s, own, want] of [['马上停止研磨，拔掉电源。', 'grinder', 'grinder'], ['同时按一下“单杯”和“蒸汽”键关机，拔掉电源。', 'board', 'panel']]) { n++; const g = S.part(s, 'coffee', C.partsOf(C.modelOf('bes870')), [own]); if (g !== want) no(s, 'want', want, 'got', g); }
n++; if (S.cut('不要打开热的水箱盖。')[0].kind !== 'ban' || S.cut('Never open a hot cap.')[0].kind !== 'ban') no('a warning is not marked');
n++; if (S.cut('别的机器，先看这几处。')[0].kind || S.cut('别让东西掉进去。')[0].kind !== 'ban') no('"another machine" is taken for something not to do');
// What the maker of a home appliance forbids is marked in Chinese as often as in English, node by node.
for (const [f, m, id] of [['vacuum', 'roomba600', 'rvdebris'], ['dish', 'bosch300', 'dwwater'], ['wash', 'lgfront', 'washake'], ['wash', 'samfront', 'wadrain'], ['wash', 'whtop', 'wasmell']]) { require('../app/' + f + '-models.js'); const w = require('../app/cars-flows.js').flowOf(m, id, f), count = l => Object.values(w.nodes).map(x => x[l].flatMap(s => S.cut(s)).filter(r => r.kind === 'ban').length).join(); n++; if (count('zh') !== count('en')) no('a warning marked in one language only', f, count('zh'), count('en')); }
n++; if (S.help(['查一下。', '仍然没水，联系客服。修好后，水流稳定。'], ['Look.', 'Still dry: contact support. When it is right, water flows.']) !== 'Still dry: contact support.' || S.help(['有汽油味：不要启动，联系救援。'], ['Fuel smell: do not start it. Call for help.'])) no('who to turn to');
n++; if (S.cut('Fuses: driver no. 1 (30 A), rear left no. 4 (30 A). Where: under the dashboard.').length !== 2) no('a fuse number ends the sentence');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
