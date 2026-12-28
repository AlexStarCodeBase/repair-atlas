// Simple drawings for the repair steps. All of them are drawn here by hand as shapes; nothing is traced or copied from a manual.
// pick(text, id, cat) reads the Chinese step text (so both languages get the same drawing) and returns the name of a drawing.
// draw(name, text, model) returns it as SVG. Colours come from the page through the pc-* classes.
(function (root) {
  const p = (d, c = 'l') => (c === 'cable' ? `<path d="${d}" class="pc-case"/>` : '') + `<path d="${d}" class="pc-${c}"/>`, c = (x, y, r, k = 'b') => `<circle cx="${x}" cy="${y}" r="${r}" class="pc-${k}"/>`, r = (x, y, w, h, q = 3, k = 'b') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" class="pc-${k}"/>`;
  const Places = () => typeof module !== 'undefined' ? require('./places.js') : root.CarPlaces, OUT = /取出|拉出|抽出|取下|拉下/;
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]);
  const t = (x, y, s, z = 13, k = 't') => `<text x="${x}" y="${y}" font-size="${z}" class="pc-${k}">${esc(s)}</text>`, g = (x, y, s, z = 1, a = 0) => `<g transform="translate(${x} ${y}) scale(${z}) rotate(${a})">${s}</g>`;
  // Shared pieces
  // way: this stroke says which way the hand moves. The tests look for it (data-way) on every step that turns, pulls, pushes or lifts something.
  const way = d => p(d, 'go').replace('/>', ' data-way=""/>');
  const arrow = (x1, y1, x2, y2, k = 'go') => { const a = Math.atan2(y2 - y1, x2 - x1), f = o => `${(x2 - 9 * Math.cos(a + o)).toFixed(1)} ${(y2 - 9 * Math.sin(a + o)).toFixed(1)}`; return p(`M${x1} ${y1}L${x2} ${y2}M${f(.55)}L${x2} ${y2}L${f(-.55)}`, k).replace('/>', ' data-way=""/>'); };
  const turn = (x, y, q, cw = 1, k = 'go') => { const ex = x + cw * q * .87, ey = y + q * .5; return p(`M${x - cw * q * .87} ${y + q * .5}A${q} ${q} 0 1 ${cw > 0 ? 1 : 0} ${ex.toFixed(1)} ${ey}`, k) + p(`M${ex - 9} ${ey - 4}L${ex.toFixed(1)} ${ey + 1}L${ex + 5} ${ey - 9}`, k).replace('/>', ' data-way=""/>'); };
  const yes = (x, y) => c(x, y, 9, 'ok') + p(`M${x - 4} ${y}l3 3.500 5.500-7`, 'w'), bad = (x, y) => c(x, y, 9, 'no') + p(`M${x - 3.500} ${y - 3.500}l7 7M${x + 3.500} ${y - 3.500}l-7 7`, 'w'), ban = (x, y, q) => c(x, y, q, 'ban') + p(`M${x - q * .7} ${y - q * .7}L${x + q * .7} ${y + q * .7}`, 'banl');
  const clock = (x, y, s, q = 17) => c(x, y, q) + p(`M${x} ${y - q * .6}V${y}L${x + q * .45} ${y + q * .3}`) + (s ? t(x, y + q + 15, s, 13, 'v') : ''), drop = (x, y, z = 1, k = 'water') => g(x, y, p('M0-9C5-2 7 2 7 5A7 7 0 0 1-7 5C-7 2-5-2 0-9z', k), z), steam = (x, y) => p(`M${x} ${y}c-5-6 5-9 0-16M${x + 11} ${y}c-5-6 5-9 0-16M${x + 22} ${y}c-5-6 5-9 0-16`, 'th');
  const wave = (x, y, w, h, k = 'water') => p(`M${x} ${y}q${w / 4}-5 ${w / 2} 0t${w / 2} 0v${h}h${-w}z`, k), ground = (y = 98) => p(`M12 ${y}H228`, 'th');
  const wheel = (x, y, q = 14) => c(x, y, q, 'dark') + c(x, y, q * .52) + c(x, y, 1.500, 'dark');
  const car = (x, y, z = 1, k = 'b') => g(x, y, p('M2 30V20Q3 15 12 14L26 3Q28 1 32 1H56Q60 1 63 4L74 14L88 17Q93 18 93 24V30z', k) + p('M22 14L30 6H42V14zM47 14V6H56L64 14z', 'glass') + wheel(22, 30, 8.500) + wheel(72, 30, 8.500), z);
  const shield = (k = 'glass') => p('M40 88Q50 24 120 20Q190 24 200 88Q120 74 40 88z', k);
  // Cars whose battery must not be clamped: the red cable goes to a red post with a flip-up cap under the hood (places.js), so the drawing shows a post, not a battery.
  const far = m => { const P = Places(); return !!(m && P && P.jump(m, 'battery')); };
  const pole = (x, y) => r(x - 4, y + 12, 44, 18, 4, 'mid') + r(x + 5, y - 6, 13, 18, 2, 'red') + r(x + 20, y - 4, 16, 7, 2, 'red') + t(x + 31, y + 27, '+', 16);
  const batt = (x, y) => r(x, y, 56, 34) + r(x + 7, y - 6, 9, 6, 1, 'red') + r(x + 40, y - 6, 9, 6, 1, 'dark') + t(x + 12, y + 20, '+', 17) + t(x + 44, y + 19, '−', 17), num = (x, y, n) => c(x, y, 9, 'act') + t(x, y + 4.500, n, 12, 'inv');
  const group = (x, y) => r(x - 28, y, 56, 16, 4) + r(x - 23, y + 16, 46, 10, 2, 'mid'), porta = (x, y) => p(`M${x - 24} ${y}h48l-4 14h-40z`, 'b') + p(`M${x - 5} ${y + 14}v7M${x + 5} ${y + 14}v7`) + r(x + 23, y + 2, 44, 9, 4, 'dark');
  const cup = (x, y) => p(`M${x - 13} ${y}h26l-3 18h-20z`) + p(`M${x + 12} ${y + 4}q9 0 7 6t-9 4`), bowl = (x, y, w = 60) => p(`M${x - w / 2} ${y}h${w}q-3 26-16 26h${32 - w}q-13 0-16-26z`), tankBox = (x, y, lvl) => r(x, y, 58, 74, 5) + wave(x + 3, y + lvl, 52, 71 - lvl);
  // The holes of a wheel. Without a model the number is not known, so only one nut is drawn, on a dashed circle.
  const ring = (x, y, q) => c(x, y, q, 'th').replace('/>', ' fill="none" stroke-dasharray="3 4"/>'), nuts = (x, y, q, z, k, m) => m?.lugs ? Array.from({ length: m.lugs }, (_, i) => g(x, y, c(0, -q, z, k), 1, i * 360 / m.lugs)).join('') : ring(x, y, q) + c(x, y - q, z, k);
  const machine = (x, y) => r(x, y, 74, 14, 4) + r(x + 44, y + 14, 30, 50, 2) + r(x + 8, y + 14, 24, 8, 2, 'mid') + r(x, y + 64, 74, 10, 3, 'dark'), bottle = (x, y, k = 'act') => r(x + 6, y, 10, 8, 2, 'dark') + p(`M${x} ${y + 20}q0-8 6-12h10q6 4 6 12v32h-22z`) + r(x + 4, y + 26, 14, 14, 2, k);
  const cloth = (x, y) => p(`M${x} ${y}q10-9 22-3t20 1q4 10-4 17t-22 3-18-3q-4-8 2-15z`, 'act') + p(`M${x + 8} ${y + 4}q8 3 6 10M${x + 24} ${y + 3}q-2 8 4 11`, 'w'), wrench = (x, y, a = 0, z = 1) => g(x, y, p('M-4 0V44H4V0Q12-4 11-14L4-8H-4L-11-14Q-12-4-4 0z', 'mid'), z, a);
  const lamp = (x, y, on) => c(x, y, 9, on ? 'lit' : 'b') + (on ? p(`M${x - 15} ${y}h-5M${x + 15} ${y}h5M${x} ${y - 15}v-5M${x - 11} ${y - 11}l-3-3M${x + 11} ${y - 11}l3-3`, 'litl') : ''), plug = (x, y) => r(x, y, 26, 18, 5, 'dark') + p(`M${x + 26} ${y + 5}h9M${x + 26} ${y + 13}h9`) + p(`M${x} ${y + 9}h-14q-14 0-14 14t-16 14`), wall = (x, y) => r(x, y, 40, 48, 6) + p(`M${x + 14} ${y + 18}v10M${x + 26} ${y + 18}v10`);
  const phone = (x, y) => r(x, y, 32, 58, 6) + r(x + 4, y + 7, 24, 40, 2, 'glass') + c(x + 16, y + 52, 1.800, 'dark'), man = (x, y, k = 'b') => c(x, y, 9, k) + p(`M${x - 16} ${y + 38}q0-24 16-24t16 24z`, k), gauge = (x, y, q, a, s) => c(x, y, q) + p(`M${x - q * .62} ${y + q * .42}A${q * .75} ${q * .75} 0 1 1 ${x + q * .62} ${y + q * .42}`, 'th') + g(x, y, p(`M0 0V${-q * .66}`, 'needle'), 1, a) + c(x, y, 3, 'dark') + (s ? t(x, y + q + 15, s, 13, 'v') : '');
  const tank2 = (x, y, lvl, k = 'cool') => r(x + 18, y - 9, 22, 10, 3, 'dark') + r(x, y, 58, 62, 8) + wave(x + 3, y + lvl, 52, 59 - lvl, k) + p(`M${x + 40} ${y + 16}h18M${x + 40} ${y + 42}h18`) + t(x + 80, y + 21, 'MAX', 11) + t(x + 80, y + 47, 'MIN', 11), air3 = k => r(34, 24, 62, 56, 8, 'dark') + p('M44 38h42M44 52h42M44 66h42', 'w') + [[52, 100], [34, 80], [70, 80]].slice(0, k).map(q => p(`M108 ${q[0]}q14-10 28 0t28 0${k > 1 ? 't28 0' : ''}`, 'flow')).join(''), tank1 = lvl => r(92, 17, 22, 10, 3, 'dark') + r(74, 26, 58, 62, 8) + wave(77, 26 + lvl, 52, 59 - lvl, 'cool') + p('M112 58h20', 'thick'), hood = (x, y, up) => (up ? p(`M${x} ${y}L${x - 52} ${y - 34}`, 'thick') + p(`M${x - 34} ${y - 4}L${x - 38} ${y - 25}`) : p(`M${x} ${y}Q${x - 40} ${y - 6} ${x - 58} ${y + 6}`, 'thick')) + p(`M${x} ${y}l18-18h40M${x} ${y}v34h52M${x - 58} ${y + 8}v26h20`) + wheel(x - 20, y + 34, 14);
  const lights = (n, on) => Array.from({ length: n }, (_, i) => lamp(60 + i * 40, 52, on(i))).join(''), key = (x, y) => r(x, y, 34, 56, 12, 'dark') + r(x + 8, y + 12, 18, 8, 3) + r(x + 8, y + 26, 18, 8, 3), filter = (x, y, k = 'b') => r(x, y, 62, 40, 3, k) + p(Array.from({ length: 7 }, (_, i) => `M${x + 8 + i * 7.700} ${y + 5}v30`).join(''), 'th'), dash = s => p('M20 94Q24 34 78 30H162Q216 34 220 94z') + s, person = (x, y) => man(x, y) + wrench(x + 27, y + 14, 20, .55);
  // m is the model's own record in models.js. `opens` there says which way its steam and hot water knobs open: 1 = clockwise, -1 = counterclockwise.
  // It is filled in only where the maker's manual says so; every other knob is drawn without a turning arrow. `water` is there only when it differs from steam.
  const opens = (s, m) => { const o = m?.opens || {}; return !o.water ? o.steam || 0 : /蒸汽或热水/.test(s) ? 0 : /热水/.test(s) ? o.water : o.steam; }, pressed = m => ['button', 'screen'].includes(m?.steam);
  const amount = s => { const m = /(\d+(?:\.\d+)?(?:\s?[–-]\s?\d+)?)\s*(分钟|秒|小时)/.exec(s); return m ? m[1].replace(/\s/g, '') + { 分钟: ' min', 秒: ' s', 小时: ' h' }[m[2]] : ''; }, find = (s, re) => (re.exec(s) || [''])[0];

  const milsign = (x, y, z = 1) => g(x, y, p('M-22 9V-9H-14V-15H6V-9H12L20-1V13H14L10 17H-12L-16 9zM-30-7V7M-30 0H-22M-5-15V-21M-13-21H3M20 4H27M28-3V12', 'litl'), z);
  const port = (k, how) => (how === 'blink' ? p('M50 104v-7h12v7h12v-7h12v7h12v-7h12', 'litl') : how === 'fast' ? p('M50 104v-7h5v7h5v-7h5v7h5v-7h5v7h5v-7h5v7h5v-7h5v7h5v-7h5v7h5v-7h5', 'litl') : how === 'on' ? p('M50 101h62', 'litl') : '') + r(48, 14, 66, 78, 12, 'dark') + c(81, 40, 13) + c(75, 40, 2.500, 'dark') + c(87, 40, 2.500, 'dark') + r(66, 66, 30, 12, 4, k) + (k === 'mid' ? '' : p('M132 60l16-8M132 72h18M132 84l16 8', k === 'red' ? 'redl' : 'go'));

  const armup = p('M58 98L128 26', 'thick') + c(58, 98, 6, 'dark') + g(128, 26, r(-10, -10, 20, 20, 3, 'act'), 1, 44) + g(128, 26, r(6, -58, 9, 116, 4, 'mid'), 1, 44);
  const D = {
    // Shared
    call: () => person(74, 30) + phone(142, 24) + p('M182 38q8 14 0 28M190 32q12 20 0 40', 'go'),
    off: () => wall(142, 28) + plug(74, 42) + arrow(128, 84, 84, 84),
    strip: s => (/插/.test(s) ? arrow(116, 88, 146, 88) : '') + wall(150, 24) + yes(198, 32) + r(28, 48, 84, 24, 5) + p('M44 55v9M52 55v9M72 55v9M80 55v9M28 60H14') + bad(104, 38),
    breaker: () => r(66, 14, 108, 82, 5) + [0, 1, 2].map(i => r(78 + i * 30, 28, 22, 50, 3) + r(83 + i * 30, i === 1 ? 54 : 32, 12, 18, 2, i === 1 ? 'red' : 'dark')).join('') + arrow(119, 104, 119, 82),
    wait: s => { const how = /大雨|天气/.test(s) ? 'sky' : /关机再开机|预热好|热好|灯亮|不再闪|一直亮|变成一直亮|加热灯灭|再摸出风口/.test(s) ? 'heat' : /擦干冲煮头|冲煮后|听到两声|再插上开机|恢复到可以用|回稳/.test(s) ? 'time' : 'cool'; return how === 'heat' ? D.heatup(/阀约/.test(s) ? '' : s) : how === 'sky' ? D.weather() : how === 'time' ? clock(120, 48, amount(s), 34) : clock(82, 42, amount(s), 26) + r(150, 18, 14, 54, 7) + c(157, 80, 13, 'water') + r(154, 52, 6, 26, 3, 'water') + arrow(186, 28, 186, 72); },
    look: () => r(38, 30, 74, 54, 6) + p('M50 46h34M50 58h48M50 70h26', 'th') + c(146, 46, 24, 'glass') + p('M163 64L188 90', 'thick'),
    book: () => p('M120 30Q92 16 58 24V88Q92 80 120 92Q148 80 182 88V24Q148 16 120 30zM120 30V92') + p('M70 40q20-3 38 3M70 54q20-3 38 3M132 43q18-6 38-3M132 57q18-6 38-3', 'th'),
    note: s => { const k = find(s, /E\d|[A-Z]{2,}[A-Z !]*(?=[^a-z]|$)|t1|CLn/).trim(); return r(28, 26, 88, 54, 6, 'dark') + t(72, 59, k && k.length < 13 ? k : '!  ?', k.length > 6 ? 13 : 20, 'inv') + r(140, 18, 58, 74, 4) + p('M150 36h38M150 50h38M150 64h22', 'th') + p('M206 44L182 82l-3 8 8-4 24-38z', 'act'); },
    lamps: s => {
      const seen = [], tint = { 红: 'red', 橙: 'lit', 黄: 'lit', 绿: 'ok', 蓝: 'water', 白: 'b' };
      for (const m of s.matchAll(/([红橙黄绿蓝白])?[^，。：；、红橙黄绿蓝]{0,8}?(不亮|常亮|闪|亮|灭)/g)) { const how = /不亮|灭/.test(m[2]) ? 'off' : m[2] === '闪' ? 'blink' : 'on', key = (m[1] || '') + how; if (!seen.some(q => q.key === key)) seen.push({ key, how, hue: tint[m[1]] || 'lit' }); }
      if (!seen.length) seen.push({ how: 'on', hue: 'lit' });
      const list = seen.slice(0, 3), x0 = 120 - (list.length - 1) * 33;
      return list.map((q, i) => { const x = x0 + i * 66; return c(x, 44, 14, q.how === 'off' ? 'b' : q.hue) + (q.how === 'off' ? p(`M${x - 6} 38l12 12M${x + 6} 38l-12 12`, 'th') : p(`M${x - 20} 44h-6M${x + 20} 44h6M${x} 24v-6M${x - 14} 30l-4-4M${x + 14} 30l4-4`, 'litl')) + (q.how === 'blink' ? p(`M${x - 22} 92v-14h11v14h11v-14h11v14h11v-14`, 'go') : q.how === 'on' ? p(`M${x - 22} 80h44`, 'go') : p(`M${x - 22} 92h44`, 'th')); }).join('');
    },
    temp: s => r(54, 24, 92, 60, 8, 'dark') + t(100, 64, (find(s, /\d+(?=°C)/) || '– –') + '°C', 24, 'inv') + clock(190, 50, ''),
    hold: s => { const free = s.replace(/没有单独的开关。/, ''), tri = /”“[^”]*”和/.test(free), two = tri || /(”|单杯|按键|键)(和|“)|同时按|再(一起)?按住/.test(free) && !/程序做一次/.test(s); return r(30, 48, 130, 34, 8) + c(two ? 68 : 95, 65, 11, 'act') + (two ? c(122, 65, 11, 'act') : '') + (tri ? c(95, 65, 11, 'act') + arrow(95, 14, 95, 46) : '') + arrow(two ? 68 : 95, 14, two ? 68 : 95, 46) + (two ? arrow(122, 14, 122, 46) : '') + (/再(一起)?按住/.test(s) ? num(48, 26, 1) + num(142, 26, 2) : '') + (amount(s) && !/倒计时/.test(s) ? clock(196, 48, amount(s)) : ''); },
    screen: () => r(52, 18, 136, 66, 8, 'dark') + r(62, 27, 116, 48, 3, 'glass') + p('M76 42h44M76 54h64') + c(160, 60, 8, 'act') + arrow(182, 100, 166, 70),
    water: () => drop(70, 50, 2.400) + p('M52 84h38', 'th') + yes(96, 30) + drop(166, 50, 2.400, 'b') + bad(194, 30),
    // Coffee machine
    tank: s => (/到底|装回|装到位|压紧|放平/.test(s) ? arrow(72, 34, 72, 92) : '') + tankBox(92, 28, 18) + p('M136 46h24') + t(180, 50, 'MAX', 12) + drop(121, 14, 1),
    seat: () => tankBox(92, 6, 22) + p('M78 70V98H164V70') + arrow(62, 22, 62, 74) + arrow(182, 22, 182, 74),
    tankwipe: s => (/装回/.test(s) ? arrow(28, 24, 28, 82) : '') + tankBox(48, 16, 24) + cloth(126, 60) + p('M120 48q24-14 48 0', 'go'),
    tankleak: s => (/取下水箱/.test(s) ? arrow(28, 72, 28, 16) : '') + tankBox(56, 8, 24) + p('M38 90h98l8 8H30z') + drop(85, 88, .7) + c(172, 44, 20, 'glass') + p('M186 58l18 20', 'thick'),
    purge: s => p('M92 8V24Q92 40 78 58L70 72', 'thick') + steam(46, 98) + (amount(s) ? clock(178, 44, amount(s)) : r(140, 80, 74, 14, 3, 'dark')) + c(92, 12, 10, 'mid'),
    knob: (s, m) => { const how = /旋钮/.test(s) ? '' : /^按|“/.test(s) ? 'button' : m?.steam; return (how === 'button' || how === 'screen' ? r(60, 26, 72, 56, 8, 'dark') + (how === 'screen' ? r(67, 33, 58, 42, 3, 'glass') : '') + c(96, 54, 13, 'act') + arrow(96, 4, 96, 36) : how === 'lever' ? r(66, 60, 60, 22, 6, 'dark') + p('M96 62L96 22', 'th') + p('M96 62L132 30', 'thick') + c(134, 28, 7, 'act') : c(96, 54, 30) + r(91, 26, 10, 30, 3, 'dark') + (opens(s, m) ? turn(96, 54, 42, opens(s, m)) : '')) + steam(176, 62) + p('M170 76h34', 'thick'); },
    knoboff: (s, m) => { const how = /开关/.test(s) ? 'rocker' : /拨杆/.test(s) && !/旋钮没关/.test(s) ? 'lever' : /旋钮/.test(s) ? '' : pressed(m) ? 'button' : m?.steam; return (how === 'button' ? r(60, 26, 72, 56, 8, 'dark') + c(96, 54, 15, 'act') : how === 'rocker' ? r(74, 22, 44, 64, 8, 'dark') + r(81, 52, 30, 26, 4, 'act') + c(96, 65, 5, 'ring') + arrow(140, 65, 122, 65) : how === 'lever' ? r(66, 66, 60, 20, 6, 'dark') + p('M96 66L132 36', 'th') + p('M96 66V26', 'thick') + c(96, 22, 7, 'act') : c(96, 54, 30) + r(91, 26, 10, 30, 3, 'dark') + (opens(s, m) ? turn(96, 54, 42, -opens(s, m)) : '')) + steam(174, 62) + ban(186, 54, 26); },
    flush: s => /取下手柄/.test(s) ? group(48, 8) + porta(48, 38) + way('M96 82Q50 98 10 80M22 78l-12 2 6 11') + clock(150, 42, amount(s)) + group(204, 8) + p('M192 36v46M204 36v46M216 36v46', 'flow') : group(96, 10) + p('M80 38v48M90 38v48M100 38v48M110 38v48', 'flow') + r(58, 88, 76, 10, 3, 'dark') + (amount(s) ? clock(184, 46, /放水 2–4 秒/.test(s) ? '2–4 s' : amount(s)) : yes(168, 60)),
    even: () => group(66, 10) + p('M50 38v44M60 38v44M70 38v44M80 38v44', 'flow') + yes(66, 98) + group(172, 10) + p('M156 38v44M164 38q0 24-6 44', 'flow') + bad(172, 98),
    lock: () => group(92, 14) + porta(92, 42) + way('M56 90Q104 106 150 88M138 86l13 2-8 11'),
    soak: s => bowl(88, 54, 100) + wave(46, 62, 84, 6, 'water') + r(62, 64, 52, 7, 3, 'mid') + c(72, 40, 4, 'glass') + c(92, 32, 6, 'glass') + c(108, 42, 3, 'glass') + clock(190, 42, amount(s) || ''),
    brush: () => r(40, 68, 76, 14, 5, 'mid') + p('M106 60l54-38', 'thick') + p('M92 66l18-14 6 9-18 13zM88 70l3 6M94 68l4 7', 'act') + drop(182, 66, 1.300) + drop(204, 58, 1),
    gasket: s => /逆时针/.test(s) ? D.unscrew() : group(82, 8) + `<ellipse cx="82" cy="56" rx="34" ry="9" class="pc-ring"/>` + `<ellipse cx="82" cy="84" rx="28" ry="7" class="pc-mid"/>` + (/装回|装上/.test(s) ? arrow(146, 82, 146, 34) : arrow(146, 34, 146, 82)),
    worn: s => /取出旧/.test(s) ? D.gasket('') : c(68, 48, 27, 'ring') + yes(68, 92) + c(172, 48, 27, 'ringbad') + p('M192 24l-8 10 7 5M150 64l7 6', 'l') + bad(172, 92),
    // The screen seen from below, with its screw in the middle
    unscrew: () => c(80, 54, 36) + c(80, 54, 9, 'dark') + p('M75 54h10', 'w') + turn(80, 54, 22, -1) + p('M124 40h46M124 54h46', 'th') + arrow(200, 28, 200, 84),
    pry: s => /逆时针/.test(s) ? D.unscrew() : c(88, 54, 34, 'ring') + wrench(154, 32, 58, .9) + arrow(128, 60, 156, 78),
    // The basket without holes goes into the handle, and the gauge shows what the pump can do.
    blindcup: () => r(40, 14, 44, 16, 3, 'act') + way('M62 36V54M55 48l7 7 7-7') + porta(62, 64) + gauge(168, 56, 34, 10, 'bar'),
    basket: () => p('M34 36h64l-7 38H41z') + yes(66, 94) + p('M142 36h64l-7 38h-20l-4-9-7 9h-19z') + bad(174, 94),
    holes: () => c(86, 54, 34) + [[-14, -12], [0, -14], [14, -12], [-18, 2], [-6, 0], [6, 0], [18, 2], [-10, 14], [4, 15]].map(q => c(86 + q[0], 54 + q[1], 2.500, 'glass')).join('') + lamp(180, 54, 1) + arrow(152, 54, 128, 54),
    dose: s => p('M58 40h84l-9 44H67z') + p('M64 58h72l-5 24H69z', 'cof') + (/多放|加一点/.test(s) ? arrow(170, 78, 170, 44) : /少放|减少|放少|取下粉/.test(s) ? arrow(170, 40, 170, 74) : '') + p('M160 88h20', 'go'),
    scale: s => r(34, 72, 78, 14, 4, 'dark') + p('M48 50h50l-6 20H54z', 'cof') + t(73, 36, find(s, /18 克/) ? '18 g' : 'g', 14, 'v') + arrow(118, 60, 142, 60) + cup(170, 50) + t(170, 36, find(s, /36 克/) ? '36 g' : 'ml', 14, 'v') + t(170, 88, amount(s), 13, 'v'),
    finer: () => [[40, 40], [58, 34], [50, 56], [70, 52], [62, 70], [42, 72]].map(q => c(q[0], q[1], 8, 'cof')).join('') + arrow(92, 54, 134, 54) + Array.from({ length: 26 }, (_, i) => c(156 + i % 6 * 9 + (i % 2) * 3, 34 + (i / 6 | 0) * 9, 2.600, 'cof')).join(''),
    coarser: () => Array.from({ length: 26 }, (_, i) => c(34 + i % 6 * 9 + (i % 2) * 3, 34 + (i / 6 | 0) * 9, 2.600, 'cof')).join('') + arrow(98, 54, 140, 54) + [[164, 40], [182, 34], [174, 56], [194, 52], [186, 70], [166, 72]].map(q => c(q[0], q[1], 8, 'cof')).join(''),
    tamp: () => p('M34 48h60l-6 34H40z') + p('M37 60h54l-4 21H41z', 'cof') + r(42, 50, 44, 9, 2, 'mid') + r(58, 24, 12, 26, 4, 'dark') + yes(64, 98) + p('M144 48h60l-6 34h-48z') + p('M147 54l54 14-3 13h-48z', 'cof') + g(174, 54, r(-22, -5, 44, 9, 2, 'mid') + r(-6, -31, 12, 26, 4, 'dark'), 1, 14) + bad(174, 98),
    shottime: () => cup(62, 66) + p('M57 26v36M67 26v36', 'flow') + r(44, 16, 36, 10, 4, 'dark') + clock(166, 44, '25–35 s', 26),
    tsour: () => cup(62, 52) + steam(51, 44) + c(168, 54, 30, 'lit') + c(168, 54, 23, 'w') + [0, 60, 120].map(a => g(168, 54, p('M0-23V23'), 1, a)).join(''),
    tbitter: () => cup(62, 52) + steam(51, 44) + [[150, 44], [182, 40], [168, 68]].map((q, i) => g(q[0], q[1], '<ellipse rx="17" ry="11" class="pc-dark"/>' + p('M-13 0q7-6 13 0t13 0', 'w'), 1, i * 40 - 20)).join('') + p('M144 22q-5-6 0-12M168 18q-5-6 0-12M192 20q-5-6 0-12', 'th'),
    todd: () => cup(62, 52) + steam(51, 44) + r(140, 22, 56, 64, 8) + t(168, 66, '?', 34, 'v'),
    beans: () => [[78, 40], [108, 34], [94, 62], [126, 58], [70, 72], [112, 84], [146, 80]].map((q, i) => g(q[0], q[1], '<ellipse rx="14" ry="9" class="pc-cof"/>' + p('M-11 0q6-5 11 0t11 0', 'w'), 1, i * 37)).join('') + p('M174 24h34v34h-34zM174 34h34') + t(191, 52, '3–4', 12),
    pressure: s => { const v = find(s, /[\d.]+(?:[–-][\d.]+)?(?= bar)/), top = parseFloat(v.split(/[–-]/).pop()), low = /低于|到不了|指针在 0/.test(s); return gauge(120, 50, 36, low ? -80 : 20, top ? v + ' bar' : 'bar'); },
    nozzle: s => p('M64 10V58', 'thick') + p('M52 56h24l-4 22H56z', 'mid') + c(60, 70, 2, 'dark') + c(68, 70, 2, 'dark') + p('M104 92L70 72', 'needle') + (amount(s) ? bowl(136, 62, 44) + p('M126 70h20', 'flow') + clock(198, 40, amount(s), 14) : arrow(126, 98, 104, 90)),
    warm: s => (/装上空手柄/.test(s) ? way('M112 74Q142 92 182 72M171 71l11 1-6 10') : '') + cup(70, 56) + steam(58, 48) + group(162, 10) + porta(150, 38) + (/装上空手柄/.test(s) ? '' : steam(144, 92)),
    milk: () => p('M70 38h54l6 50H64z') + p('M124 48q20 2 4 28') + wave(68, 60, 58, 26, 'milk') + p('M150 6L108 24L98 66', 'thick') + c(98, 72, 4, 'glass') + c(88, 66, 3, 'glass'),
    cloth: () => porta(72, 40) + cloth(132, 58) + p('M126 46q26-14 52 0', 'go'),
    rimwipe: () => p('M40 44h84l-9 42H49z') + p('M46 50h72l-7 32H53z', 'cof') + [[46, 40], [62, 38], [104, 38], [118, 40]].map(q => c(q[0], q[1], 3, 'cof')).join('') + cloth(150, 26) + p('M42 28Q82 8 136 26M126 18l11 9-13 4', 'go'),
    wetplug: () => wall(156, 14) + plug(96, 30) + wave(40, 88, 170, 10) + drop(176, 76, .9) + drop(112, 66, .9) + c(48, 32, 20, 'glass') + p('M62 46l16 18', 'thick'),
    atrim: () => group(110, 6) + porta(110, 33) + p('M104 56v26M116 56v26', 'oill') + drop(76, 60, 1.100) + drop(70, 84, 1.100) + drop(150, 62, 1.100) + drop(154, 86, 1.100),
    atwand: () => machine(50, 8) + p('M124 20h14V46L150 70', 'thick') + drop(154, 88, 1.300) + p('M176 60q10 14 0 28', 'warnl'),
    atbase: () => r(44, 10, 20, 58, 4, 'glass') + machine(66, 8) + p('M30 92q20-9 46-6t60-2 36 7-28 8-76 0-38-7z', 'water') + drop(54, 80, 1),
    tray: () => machine(52, 6) + p('M44 88h90l-6 12H50z', 'dark') + wave(54, 91, 70, 3) + arrow(142, 92, 188, 92),
    normal: () => machine(40, 10) + p('M58 34v36', 'flow') + drop(58, 82, .6) + c(178, 50, 24, 'ok') + p('M166 50l9 10 15-20', 'w3'),
    leak: () => machine(66, 8) + p('M40 94q14-10 34-6t44-2 44 6-20 8-60 0-42-6z', 'water') + drop(172, 72, 1.300),
    dryoff: () => machine(40, 10) + cloth(130, 66) + p('M126 52q28-14 56 0', 'go'),
    descale: () => bottle(44, 26) + tankBox(140, 22, 26) + p('M74 34q30-26 76-16', 'go') + p('M142 10l9 8-11 6', 'go'),
    vinegar: () => bottle(56, 30) + yes(92, 40) + bottle(146, 30, 'lit') + bad(182, 40),
    rinse: s => tankBox(52, 24, 16) + drop(81, 10, 1) + turn(168, 54, 26) + t(168, 60, find(s, /\d+(?:[–-]\d+)?(?= ?箱)/) ? '×' + find(s, /\d+(?:[–-]\d+)?(?= ?箱)/) : '↻', 16, 'v'),
    container: s => (/热水口下/.test(s) ? p('M104 6V34L98 44', 'thick') + p('M97 48v18', 'flow') : /取下手柄，蒸汽棒|仍在蒸汽棒|移到蒸汽棒/.test(s) ? p('M112 6V28L104 48', 'thick') + p('M104 52v12', 'flow') : (group(70, 8) + p('M64 38v26M76 38v26', 'flow')) + (/冲煮头下/.test(s) && !/蒸汽棒/.test(s) ? '' : p('M150 6V28L142 48', 'thick') + p('M142 52v12', 'flow'))) + p('M38 66h140l-8 30H46z') + t(108, 88, find(s, /2 升/) ? '2 L' : '', 14, 'v'),
    blind: () => group(62, 8) + porta(62, 60) + r(140, 48, 44, 14, 3, 'b') + c(162, 36, 9, 'act') + arrow(136, 56, 98, 56),
    cycle: s => { const m = /(\d+)\s*秒[^，。]*，\s*(?:停|放下等|放下)约?\s*(\d+)\s*秒/.exec(s), k = /重复\s*(\d+)|再做\s*(\d+)|至少\s*(\d+)/.exec(s); return group(74, 6) + p('M60 34v28M74 34v28M88 34v28', 'flow') + porta(74, 70) + turn(180, 46, 26) + t(180, 51, k ? '×' + (k[1] || k[2] || k[3]) : '↻', 16, 'v') + (m ? t(180, 98, m[1] + ' s / ' + m[2] + ' s', 13, 'v') : ''); },
    valve: () => r(86, 34, 44, 34, 4) + r(94, 16, 28, 18, 3, 'dark') + p('M54 51h32M130 51h32M108 68v20', 'thick') + drop(108, 98, .8),
    hopper: () => p('M74 12h72l-14 34H88z', 'glass') + [[92, 24], [108, 22], [124, 25], [100, 36], [116, 36]].map(q => c(q[0], q[1], 5, 'cof')).join('') + r(84, 48, 52, 44, 5) + turn(180, 40, 20) + arrow(56, 18, 56, 50),
    burr: s => (/取下/.test(s) ? arrow(28, 78, 28, 26) : '') + c(78, 54, 34, 'mid') + c(78, 54, 13) + p('M78 20v20M78 68v20M44 54h20M92 54h20M54 30l14 14M102 30L88 44M54 78l14-14M102 78L88 64') + p('M136 76l48-44', 'thick') + p('M126 84l12-14 8 8-13 12z', 'act'),
    stone: () => p('M50 18h72l-14 40H64z', 'glass') + [[70, 30], [88, 28], [104, 32]].map(q => c(q[0], q[1], 5, 'cof')).join('') + p('M78 44l10-5 9 6-3 8h-13z', 'red') + arrow(130, 50, 172, 28) + bad(190, 24),
    pump: () => r(60, 38, 70, 36, 8) + r(130, 48, 20, 16, 3, 'mid') + p('M40 56h20M150 56h26', 'thick') + p('M72 28q8-8 16 0t16 0 16 0M72 84q8 8 16 0t16 0 16 0', 'go'),
    ear: () => p('M66 34H52V62H66L88 80V16z', 'b') + p('M102 34q10 14 0 28M116 26q18 22 0 44M130 18q26 30 0 60', 'go') + r(170, 36, 32, 32, 6, 'mid'),
    // Car
    gear: () => r(44, 12, 52, 84, 10) + ['P', 'R', 'N', 'D'].map((s, i) => (i ? '' : c(70, 26, 10, 'act')) + t(70, 31 + i * 20, s, 14, i ? 't' : 'inv')).join('') + p('M150 12L170 56', 'thick') + r(150, 56, 48, 20, 4, 'dark') + arrow(206, 26, 186, 52),
    softpedal: () => p('M60 10L74 40', 'thick') + r(52, 40, 46, 18, 4, 'dark') + yes(74, 92) + p('M150 10L176 72', 'thick') + r(158, 72, 46, 18, 4, 'dark') + arrow(214, 30, 214, 70, 'warnl') + p('M134 94h92', 'th'),
    // The parking brake is a pedal, a lever or a switch, and some switches work the other way round. sorts.js takes that from the model's own steps.
    // m.park is the drawing of how this car's parking brake is let go, or 'auto' when it has no control of its own.
    handbrake: (s, m) => {
      if (/松开/.test(s)) return D.brakeoff(s, m);
      const k = m && m.park, sw = r(140, 24, 62, 62, 10, 'dark') + c(171, 55, 17) + t(171, 62, 'P', 20), lamp = c(62, 54, 28, 'red') + t(62, 63, 'P', 25, 'inv');
      return lamp + ({ pbdown: () => sw + arrow(218, 86, 218, 28), pbutton: () => sw + arrow(218, 28, 218, 86), pbtoggle: () => sw + arrow(228, 40, 206, 50), pbpull: () => r(146, 46, 50, 18, 8, 'act') + arrow(171, 104, 171, 68), pbpedal: () => p('M142 10L166 58', 'thick') + r(140, 58, 58, 22, 5, 'dark') + arrow(218, 24, 218, 82), auto: () => r(140, 24, 62, 62, 10, 'dark') + t(171, 65, 'P', 30, 'inv') }[k] || (() => r(110, 34, 40, 40, 8, 'dark') + c(130, 54, 11) + t(130, 59, 'P', 14) + p('M164 44l-6 20', 'thick') + p('M176 86L212 40', 'thick') + p('M170 88h54') + arrow(232, 66, 224, 36)))();
    },
    warnlamp: () => dash(c(120, 62, 22, 'lit') + t(120, 71, '!', 26, 'on') + p('M84 62h-12M156 62h12', 'litl')),
    // Engine light. The outline is our own, the same one looks.js uses.
    millamp: () => r(12, 10, 98, 72, 10, 'dark') + milsign(61, 48) + r(130, 10, 98, 72, 10, 'dark') + milsign(179, 48) + p('M140 24l-6-6M218 24l6-6M140 68l-6 6M218 68l6 6', 'litl') + p('M34 98H88', 'litl') + p('M140 98h10M158 98h10M176 98h10M194 98h24', 'litl'),
    milonly: () => dash(milsign(120, 60, 1.3)) + yes(206, 32),
    milred: () => dash(milsign(88, 60) + p('M152 36V62M152 40h9M152 48h9M152 56h9M152 62a5 5 0 1 0 .01 0', 'redl')),
    milshake: () => r(30, 16, 74, 62, 10, 'dark') + milsign(67, 47, .9) + car(136, 44, .9) + p('M130 40q-7 14 0 28M122 36q-8 18 0 36M226 40q7 14 0 28', 'go'),
    redheat: () => dash(p('M120 32V66M120 36h11M120 45h11M120 54h11M120 66a6 6 0 1 0 .01 0M90 86q7-7 15 0t15 0 15 0 15 0', 'redl')),
    redoil: () => dash(p('M84 52L96 60H126L154 45L132 76H98V58M112 58V48M105 48H121M160 60q6 9 0 11-6-2 0-11', 'redl')),
    fueldoor: () => p('M20 20H150V92H20z') + r(62, 34, 44, 44, 8, 'dark') + p('M106 34l34 6v44l-34-6z', 'act') + arrow(176, 30, 144, 54) + yes(196, 74),
    funnel: () => r(30, 16, 92, 78, 10) + c(76, 55, 26, 'dark') + p('M58 40h36l-12 16v18H70V56z', 'act') + arrow(76, 34, 154, 20) + bad(180, 24),
    portlook: () => r(44, 18, 74, 76, 12, 'dark') + c(70, 42, 6) + c(92, 42, 6) + c(81, 60, 8) + p('M66 78l5-5 4 6M88 76l7 3', 'litl') + c(164, 46, 24, 'glass') + p('M181 64L206 90', 'thick'),
    portred: () => port('red'), portblue: () => port('water'), portoff: () => port('mid'), portamber: () => port('lit', 'on'), portamberblink: () => port('lit', 'blink'), portbluesteady: () => port('water', 'on'), portblueblink: () => port('water', 'blink'), portredblink: () => port('red', 'blink'), portslow: () => port('b', 'blink'), portfast: () => port('b', 'fast'),
    readylamp: () => dash(r(82, 46, 76, 30, 6, 'ok') + t(120, 67, 'READY', 18, 'inv')),
    nohv: () => p('M20 62C60 20 100 96 140 54S190 40 214 52', 'litl') + r(8, 50, 20, 26, 4, 'dark') + ban(120, 56, 38),
    unlockcar: () => r(34, 24, 34, 56, 12, 'dark') + r(42, 36, 18, 8, 3) + r(42, 50, 18, 8, 3) + p('M78 44q8 8 0 18M88 38q12 14 0 30', 'go') + car(118, 44, 1.100),
    hotplugs: () => wall(70, 28) + p('M124 30q8 8 0 16t0 16M138 30q8 8 0 16t0 16', 'redl') + bad(196, 46),
    battlamp: () => dash(r(94, 50, 52, 30, 3, 'red') + r(101, 44, 9, 6, 1, 'red') + r(130, 44, 9, 6, 1, 'red') + t(106, 71, '−', 18, 'inv') + t(134, 71, '+', 18, 'inv')),
    fobstart: () => key(50, 28) + p('M94 40q10 14 0 28M104 34q14 20 0 40', 'go') + c(164, 54, 28, 'dark') + t(164, 52, 'START', 11, 'inv') + t(164, 65, 'STOP', 11, 'inv'),
    startpress: () => p('M44 10L62 44', 'thick') + r(38, 44, 52, 18, 4, 'dark') + arrow(104, 16, 80, 38) + p('M30 78h70', 'th') + c(170, 50, 32, 'dark') + t(170, 48, 'START', 12, 'inv') + t(170, 63, 'STOP', 12, 'inv') + num(64, 92, 1) + num(170, 98, 2),
    starthold: s => p('M34 10L50 44', 'thick') + r(26, 44, 50, 18, 4, 'dark') + arrow(90, 16, 68, 38) + c(130, 50, 30, 'dark') + t(130, 48, 'START', 11, 'inv') + t(130, 62, 'STOP', 11, 'inv') + clock(200, 44, amount(s)),
    gaspedal: () => t(52, 98, 'BRAKE', 11) + p('M36 10L52 46', 'thick') + r(26, 46, 52, 18, 4, 'dark') + p('M104 84h70', 'th') + p('M124 20L146 62', 'thick') + r(136, 60, 22, 24, 4, 'act') + arrow(178, 22, 160, 54) + t(147, 98, 'GAS', 11) + c(206, 66, 22, 'dark') + t(206, 70, 'START', 9, 'inv'),
    keyslot: () => p('M30 72h62v26H30z') + r(46, 66, 30, 8, 2, 'dark') + g(44, 2, key(0, 0), .800) + arrow(94, 20, 94, 58) + p('M112 54h16', 'th') + c(176, 54, 30, 'dark') + t(176, 52, 'START', 11, 'inv') + t(176, 66, 'STOP', 11, 'inv'),
    refuel: () => car(20, 44, 1.200) + ground(94) + r(176, 30, 34, 62, 4, 'mid') + r(182, 38, 22, 14, 2, 'glass') + p('M176 58q-18-2-20 6t-18 2', 'thick'),
    fuelgauge: () => dash(gauge(120, 66, 26, -62) + t(86, 84, 'E', 14) + t(154, 84, 'F', 14)),
    twocars: () => car(10, 40, 1.050) + car(122, 40, 1.050) + p('M114 34v44', 'warnl') + t(56, 24, 'P', 16, 'v') + t(172, 24, 'P', 16, 'v') + ground(83),
    jumpred: (s, m) => (far(m) ? pole(24, 56) : batt(24, 56)) + batt(160, 56) + p('M36 46C50 8 158 8 172 46', 'redl') + num(36, 28, /先接救援|一头接救援电瓶的正极（\+），另一头接你/.test(s) ? 2 : 1) + num(172, 28, /先接救援|一头接救援电瓶的正极（\+），另一头接你/.test(s) ? 1 : 2) + (far(m) ? '' : t(52, 104, '12V', 11)) + t(188, 104, '12V', 11),
    jumpblack: () => batt(160, 56) + p('M200 46C188 8 70 8 52 60', 'cable') + num(204, 28, 1) + num(44, 42, 2) + p('M26 74h44v18H26z', 'mid') + c(48, 72, 6, 'dark') + batt(92, 60) + bad(120, 44),
    jumpother: () => batt(36, 54) + p('M48 44C60 14 130 20 150 40', 'redl') + p('M80 44C96 30 130 40 150 56', 'cable') + r(150, 26, 52, 46, 6) + t(176, 54, '12V', 15) + num(48, 26, 1) + num(92, 26, 2),
    jumprun: s => car(8, 44, 1.050) + car(124, 44, 1.050) + p('M104 58q10-10 20 0', 'redl') + p('M104 66q10-10 20 0', 'cable') + num(172, 26, 1) + (amount(s) ? t(120, 30, amount(s), 13, 'v') : '') + num(58, 26, 2) + ground(86),
    jumpoff: (s, m) => { const yours = /然后(拆)?你车/.test(s) ? 3 : 4; return /^拆线时先拆黑线/.test(s) ? batt(70, 54) + arrow(114, 44, 134, 14) + arrow(82, 44, 62, 14) + num(152, 18, 1) + num(44, 18, 2) : p('M12 74h36v18H12z', 'mid') + c(30, 72, 6, 'dark') + (far(m) ? pole(76, 58) : batt(76, 58)) + batt(168, 58) + [[30, 60, 1], [212, 46, 2], [179, 46, 7 - yours], [87, 46, yours]].map(q => arrow(q[0], q[1], q[0], q[1] - 16, q[2] < 3 ? 'l' : 'redl') + num(q[0], q[1] - 28, q[2])).join(''); },
    batttest: () => batt(48, 52) + r(140, 34, 56, 52, 6, 'dark') + t(168, 66, '12V', 15, 'inv') + p('M60 44C70 14 140 14 152 34', 'redl') + p('M92 44C100 28 130 26 168 34', 'cable'),
    acoff: () => c(62, 50, 26) + t(62, 56, 'A/C', 15) + ban(62, 50, 32) + p('M126 78q22 6 40-2l6-46q-22-6-34 4z') + p('M190 34q8 6 0 12t0 12M204 34q8 6 0 12t0 12', 'th') + bad(150, 98),
    roadside: () => p('M0 92H240', 'th') + p('M14 102h26M60 102h26M106 102h26M152 102h26M198 102h26', 'th') + car(62, 48, 1.200) + p('M56 58l-10-5M56 66H44M176 58l10-5M176 66h12', 'litl') + p('M22 88l10-18 10 18z', 'red') + t(118, 34, 'P', 18, 'v'),
    tow: () => ground(94) + p('M20 86V54h34l14 16h20v16z') + p('M30 62h18l8 10H30z', 'glass') + wheel(42, 86, 9) + p('M88 78h30L150 30', 'thick') + p('M150 30v14') + g(134, 34, car(0, 0, .95), 1, 10) + wheel(76, 86, 9),
    gascap: s => /没有油箱盖要拧/.test(s) ? D.capless() : r(44, 18, 70, 74, 10) + c(79, 55, 24, 'dark') + r(75, 34, 8, 42, 3, 'mid') + turn(79, 55, 34) + (p('M160 40l8 8M178 34v12M196 40l-8 8', 'go') + t(178, 74, 'click', 14, 'v')),
    capseal: s => (/取下油箱盖/.test(s) ? turn(70, 52, 38, -1) : /拧紧/.test(s) ? turn(70, 52, 38) : '') + c(70, 52, 28, 'dark') + c(70, 52, 20, 'ringo') + yes(70, 94) + c(170, 52, 28, 'dark') + c(170, 52, 20, 'ringbad') + p('M184 30l-6 10M156 66l-8 6', 'w') + bad(170, 94),
    obd: () => r(130, 16, 66, 74, 8, 'dark') + r(138, 26, 50, 24, 3, 'glass') + t(163, 43, 'P0…', 14) + c(150, 68, 5) + c(176, 68, 5) + p('M130 54H96', 'thick') + p('M44 38h50l-6 32H50z') + p('M56 48h26M58 58h22', 'th'),
    // A car without a dipstick (gauge in cars-models.js) shows its level on the screen.
    dip: (s, m) => m && ['run', 'off'].includes(m.gauge) ? D.oilscreen(s, m) : arrow(104, 34, 60, 34) + arrow(60, 76, 104, 76) + p('M34 54H150', 'thick') + c(24, 54, 10, 'act') + r(140, 44, 80, 20, 4) + r(172, 44, 48, 20, 4, 'oil') + p('M158 38v32M206 38v32') + t(158, 88, 'MAX', 11) + t(206, 88, 'MIN', 11),
    oiladd: s => { const all = [...new Set(s.replace(/（?(买不到|没有)时[^，。）]*/g, '').match(/\d+W-\d+/g) || [])]; if (all.length > 3) all.length = 0; return p('M96 22h60l-20 26v22h-20V48z', 'mid') + r(98, 72, 56, 14, 4, 'dark') + p('M40 12l44 6-6 12-38 34-18-24z', 'b') + p('M82 28q20 0 34 18', 'oill') + all.map((w, i) => t(196, 60 + (i - (all.length - 1) / 2) * 24, w, 15, 'v')).join(''); },
    level: s => car(60, 30, 1.200) + ground(77) + p('M96 88h48') + c(120, 88, 4, 'act') + (amount(s) ? t(120, 106, amount(s), 13, 'v') : ''),
    oilleak: () => car(56, 26, 1.250) + ground(74) + p('M76 88q16-8 40-4t26 6-30 6-36-8z', 'oil') + c(182, 78, 15, 'glass') + p('M193 89l12 12', 'thick'),
    steamhood: () => hood(120, 52, 0) + steam(70, 38) + arrow(178, 92, 216, 92) + bad(82, 14),
    fan: () => r(56, 12, 86, 82, 6) + [0, 90, 180, 270].map(a => g(99, 53, p('M0 0Q-14-14-4-32Q14-24 0 0z', 'mid'), 1, a)).join('') + c(99, 53, 6, 'dark') + turn(180, 54, 20),
    reserve: s => tank2(74, 26, 26) + (/拧开/.test(s) ? turn(40, 42, 20, -1) : ''),
    reservelow: () => tank2(74, 26, 50) + p('M54 62v18M47 73l7 9 7-9', 'redl'),
    reserveempty: () => tank2(74, 26, 58) + bad(103, 54),
    markok: () => tank1(26), marklow: () => tank1(44) + p('M54 56v18M47 67l7 9 7-9', 'redl'), markempty: () => tank1(58) + bad(103, 54),
    keyaway: () => key(60, 26) + p('M100 40q10 14 0 28M112 32q16 22 0 44', 'go') + phone(168, 24) + bad(184, 92),
    airstrong: () => air3(3), airweak: () => air3(1), airnone: () => air3(0) + bad(160, 52),
    standback: () => hood(100, 52, 0) + steam(50, 38) + arrow(150, 60, 176, 60) + person(196, 40),
    rangedrop: () => dash(r(66, 44, 100, 34, 6) + r(166, 54, 6, 14, 2, 'dark') + r(70, 48, 30, 26, 3, 'lit') + arrow(156, 61, 112, 61)),
    refill: () => tank2(100, 38, 20) + bottle(36, 14, 'cool') + arrow(66, 32, 104, 24),
    hotcap: () => c(100, 60, 30, 'dark') + p('M78 60h44M100 38v44', 'w') + steam(88, 28) + ban(100, 56, 44) + r(176, 24, 12, 48, 6) + c(182, 80, 11, 'red') + r(179, 34, 6, 44, 3, 'red'),
    mix: () => bottle(48, 28, 'cool') + bottle(154, 28, 'red') + p('M112 50h16M120 42v16', 'go') + ban(120, 52, 22),
    drip: () => p('M30 20H150V34H30z', 'mid') + drop(70, 56, 1, 'cool') + drop(90, 72, 1.200, 'cool') + p('M50 94q16-10 40-6t28 6-34 5-34-5z', 'cool') + person(186, 40),
    heater: () => c(56, 50, 26) + p('M44 60q12-8 24 0M46 40q10-8 20 0', 'redl') + arrow(96, 50, 124, 50) + p('M140 30q8 8 0 16t0 16M156 30q8 8 0 16t0 16M172 30q8 8 0 16t0 16', 'redl') + p('M200 24v52M190 34l10-10 10 10', 'go'),
    tempgauge: () => dash(gauge(120, 66, 26, 58) + t(86, 84, 'C', 14) + t(154, 84, 'H', 14, 'v')),
    coldgauge: () => dash(gauge(120, 66, 26, -120) + t(86, 84, 'C', 14, 'v') + t(154, 84, 'H', 14)),
    flat: () => c(66, 48, 34, 'dark') + c(66, 48, 17) + ground(83) + p('M140 78Q138 14 172 14T206 78Q224 84 200 83H146Q122 84 140 78z', 'dark') + c(172, 54, 17) + yes(20, 24) + bad(222, 24),
    tgauge: s => c(76, 52, 36, 'dark') + c(76, 52, 18) + p('M112 52h20', 'thick') + gauge(164, 48, 26, 10, find(s, /\d+(?= ?psi)/) ? find(s, /\d+(?= ?psi)/) + ' psi' : 'psi') + (amount(s) ? t(76, 104, amount(s), 13, 'v') : ''),
    doorlabel: () => p('M36 8H112V98H36z') + p('M46 18h56v30H46z', 'glass') + r(122, 26, 88, 54, 4) + t(166, 46, 'PSI / kPa', 13) + p('M134 58h64M134 68h44', 'th') + p('M112 60h10', 'go'),
    // The tire light: steady on the left, flashing first on the right.
    tirelamp: () => { const l = (x, k) => g(x, 40, p('M-13-20Q-28 0-14 14H14Q28 0 13-20M0-14V4M0 10v.01', k)); return r(12, 10, 98, 72, 10, 'dark') + l(61, 'litl') + r(130, 10, 98, 72, 10, 'dark') + l(179, 'litl') + p('M146 24l-6-6M142 40h-8M212 24l6-6M216 40h8M146 58l-6 6M212 58l6 6', 'litl') + p('M34 98H88', 'litl') + p('M140 98h10M158 98h10M176 98h10M194 98h24', 'litl'); },
    // Measure, then compare with the label in the door opening.
    shorttrip: () => ground(94) + g(34, 62, p('M-20 0L0-18 20 0M-14-4V30H14V-4')) + car(66, 52, .8) + arrow(150, 74, 172, 74) + r(180, 50, 36, 42, 3) + r(186, 58, 10, 10, 1, 'glass') + r(200, 58, 10, 10, 1, 'glass') + p('M112 10v32M98 18l28 16M126 18l-28 16', 'flow'),
    roofload: s => (/拆下/.test(s) ? arrow(40, 50, 40, 14) : '') + ground(96) + car(62, 48, 1.250) + r(94, 30, 54, 16, 5, 'act') + p('M100 46v4M142 46v4', 'thick') + p('M226 22h-52q-9 0-9 8M226 38h-48M226 54h-40', 'flow'),
    fastdrive: () => gauge(56, 48, 34, 62) + car(122, 40, 1.050) + p('M104 48h12M98 60h16M104 72h12', 'go') + ground(80),
    hotwheel: () => ground(96) + wheel(62, 62, 32) + p('M96 40q10-8 0-16t0-16M112 48q10-8 0-16t0-16M28 40q-10-8 0-16t0-16', 'redl') + c(62, 62, 17, 'red') + g(176, 60, p('M-6 26V-14q0-6 5-6t5 6V2q5-6 9 0 5-4 9 2 5-2 6 4v12q0 12-10 12h-10q-6 0-14-6z')) + ban(182, 62, 36),
    tripcalc: s => r(18, 24, 32, 62, 4, 'mid') + r(24, 32, 20, 14, 2, 'glass') + p('M50 40h7q7 0 7 9v18', 'thick') + (zh => t(104, 50, zh ? 'L' : 'miles', 17, 'v') + p('M84 60h40', 'thick') + t(104, 82, zh ? 'km' : 'gal', 17, 'v') + (zh ? t(147, 66, '× 100', 13) : ''))(/[\u4e00-\u9fff]/.test(s)) + r(172, 34, 56, 44, 8, 'dark') + t(200, 60, '0.0', 18, 'inv') + t(200, 72, 'TRIP', 8, 'inv'),
    tirecheck: () => c(44, 54, 30, 'dark') + c(44, 54, 15) + p('M74 54h12', 'thick') + gauge(104, 48, 19, 10) + t(104, 86, 'psi', 12, 'v') + t(136, 60, '=', 20) + p('M156 98V40Q160 8 186 8H226V98z') + p('M166 44Q168 18 188 18H216V44z', 'glass') + p('M164 58h12', 'thick') + r(186, 56, 36, 26, 3, 'lit') + t(204, 74, 'psi', 14),
    inflate: () => c(60, 54, 38, 'dark') + c(60, 54, 19) + p('M97 62h18q14 0 14 14t16 14', 'thick') + r(146, 60, 60, 34, 6) + gauge(176, 34, 22, 20) + p('M176 56v5') + arrow(136, 48, 108, 48),
    tpmsset: () => r(28, 12, 128, 80, 8, 'dark') + r(36, 20, 112, 64, 3, 'glass') + car(56, 38, .8) + p('M52 32v8M122 32v8M52 66v8M122 66v8', 'thick') + r(172, 34, 48, 28, 8, 'act') + p('M188 48l6 6 11-12', 'w') + p('M196 98V74M188 82l8-8 8 8', 'go'),
    tireshop: () => c(56, 54, 36, 'dark') + c(56, 54, 18) + p('M80 22l10-10M86 26l10-8', 'thick') + arrow(104, 54, 136, 54) + person(182, 30),
    drive: () => p('M0 92H240', 'th') + car(46, 46, 1.300) + arrow(180, 60, 222, 60),
    nail: () => c(90, 52, 38, 'dark') + c(90, 52, 19) + g(132, 34, p('M0 0L-18 9', 'needle') + p('M3-6l5 11', 'thick')) + p('M150 24q8 4 6 12M160 18q12 8 9 20', 'th'),
    chock: s => /对角/.test(s) ? r(98, 12, 44, 84, 14) + p('M108 32h24l-3 12h-18z', 'glass') + [[80, 28, 'dark'], [160, 28, 'red'], [80, 82, 'dark'], [160, 82, 'dark']].map(q => r(q[0] - 7, q[1] - 13, 14, 26, 4, q[2])).join('') + p('M70 64h20v-8zM70 100h20v8z', 'act') + bad(186, 28) + p('M150 38L92 74', 'th') : ground(90) + car(46, 40, 1.450) + p('M58 90l12-16v16zM98 90L86 76v14z', 'act'),
    loosen: (s, m) => ground(96) + c(92, 54, 42, 'dark') + c(92, 54, 25) + nuts(92, 54, 14, 4, 'mid', m) + p('M92 40L172 24', 'thick') + way('M182 74V40M174 49l8-9 8 9'),
    jack: (s, m) => ground(98) + (m?.body === 'pickup' ? c(62, 58, 27, 'dark') + c(62, 58, 13) + p('M74 58H176', 'thick') + p('M112 90h44l-22-20zM112 90l22-20 22 20') + r(124, 62, 20, 12, 2, 'act') : p('M20 40H150Q160 40 160 30V14') + c(52, 58, 27, 'dark') + c(52, 58, 13) + p('M92 90h56l-28-24zM92 90l28-24 28 24') + r(110, 46, 20, 18, 2, 'act')) + arrow(168, 90, 168, 60) + p('M186 40q10-7 20 0 10-7 20 0v26q-10-7-20 0-10-7-20 0zM206 40v26') + p('M191 48h10M191 54h10', 'th') + c(216, 51, 4, 'act') + p('M34 92h36', 'go'),
    swap: (s, m) => c(60, 54, 36, 'dark') + c(60, 54, 20) + p('M34 86h52', 'thick') + arrow(104, 54, 138, 54) + c(182, 54, 34, 'dark') + c(182, 54, 20, 'lit') + nuts(182, 54, 12, 3, 'dark', m) + bad(60, 100) + yes(182, 100),
    star: (s, m) => { const any = !m?.lugs, at = any ? [[0, 1], [180, 2]] : m.lugs === 6 ? [[-30, 1], [150, 2], [270, 3], [90, 4], [210, 5], [30, 6]] : [[0, 1], [144, 2], [288, 3], [72, 4], [216, 5]], nm = [...new Set([...s.matchAll(/(最多 )?(\d+(?:–\d+)?) N·m/g)].filter(x => !x[1]).map(x => x[2]))].slice(0, 2); return c(76, 54, 44) + (any ? ring(76, 54, 28) + t(61, 60, '?', 15) + t(91, 60, '?', 15) + arrow(76, 40, 76, 67) : '') + at.map(q => { const a = (q[0] - 90) * Math.PI / 180; return num(76 + 28 * Math.cos(a), 54 + 28 * Math.sin(a), q[1]); }).join('') + turn(180, 40, 18) + (nm.length ? t(180, 84, nm.join(' / ') + ' N·m', 15, 'v') : ''); },
    spare: () => c(66, 56, 36, 'dark') + c(66, 56, 22, 'lit') + c(170, 48, 32) + p('M170 48L188 30', 'needle') + t(170, 98, 'MAX', 13, 'v'),
    penny: () => p('M24 94V54h22v24h20V54h26v24h20V54h26v40z', 'dark') + c(79, 46, 26, 'lit') + p('M79 72a11 13 0 1 0-1 0zM70 56h18') + arrow(168, 22, 168, 66) + t(168, 90, '2/32″', 14, 'v'),
    treadbar: () => p('M24 90V36h36v36h36V36h36v36h36V36h36v54z', 'dark') + r(60, 62, 36, 10, 1, 'act') + r(132, 62, 36, 10, 1, 'act') + arrow(78, 14, 78, 54),
    sidewall: () => c(64, 54, 38, 'dark') + c(64, 54, 19) + yes(64, 54) + c(172, 54, 38, 'dark') + c(172, 54, 19) + c(206, 36, 9, 'red') + p('M148 78l8 5 2 7M140 40l6-4', 'w') + bad(172, 54),
    dot: () => c(76, 100, 82, 'dark') + c(76, 100, 34) + t(76, 48, 'DOT … 2524', 14, 'inv') + r(85, 33, 38, 21, 4, 'ringo') + arrow(186, 44, 146, 44),
    rotate: () => r(98, 14, 44, 82, 14) + p('M108 34h24l-3 12h-18z', 'glass') + [[80, 28], [160, 28], [80, 84], [160, 84]].map(q => r(q[0] - 7, q[1] - 13, 14, 26, 4, 'dark')).join('') + arrow(56, 82, 56, 30) + arrow(184, 30, 184, 82),
    align: () => r(98, 18, 44, 74, 14) + [[80, 32], [160, 32], [80, 80], [160, 80]].map((q, i) => g(q[0], q[1], r(-7, -13, 14, 26, 4, 'dark'), 1, i < 2 ? (i ? -12 : 12) : 0)).join('') + p('M80 8v90M160 8v90', 'th'),
    shake: () => c(90, 54, 34) + c(90, 54, 9, 'dark') + p('M90 63v25M81 52L57 46M99 52l24-6') + p('M40 30q-8 24 0 48M30 38q-6 16 0 32M140 30q8 24 0 48M150 38q6 16 0 32', 'go') + gauge(200, 46, 22, 40),
    bgrind: () => c(84, 54, 36, 'mid') + c(84, 54, 11) + r(108, 24, 20, 40, 3, 'red') + p('M142 32l12 8-12 8 12 8-12 8M166 26l14 10-14 10 14 10-14 10', 'warnl') + bad(210, 54),
    bsqueal: () => c(84, 54, 36, 'mid') + c(84, 54, 11) + r(108, 24, 20, 40, 3, 'act') + p('M142 40q5-12 10 0t10 0 10 0 10 0 10 0M142 56q5-12 10 0t10 0 10 0 10 0 10 0', 'warnl'),
    bbrief: () => c(84, 54, 36, 'mid') + c(84, 54, 11) + r(108, 24, 20, 40, 3, 'act') + drop(60, 38, .8) + drop(96, 82, .8) + drop(70, 74, .7) + p('M142 48q6-10 12 0', 'go') + clock(190, 50, ''),
    vbrake: () => p('M54 14L68 46', 'thick') + r(46, 46, 46, 18, 4, 'dark') + arrow(110, 28, 110, 68) + car(138, 44, .9) + p('M132 40q-7 14 0 28M226 40q7 14 0 28', 'go') + ground(80),
    vspeed: () => gauge(62, 50, 34, 50) + car(124, 44, .95) + p('M118 40q-7 14 0 28M220 40q7 14 0 28', 'go') + p('M124 88h84', 'th'),
    vidle: () => t(56, 66, 'P', 38, 'v') + car(110, 44, 1) + p('M104 40q-7 14 0 30M212 40q7 14 0 30', 'go') + ground(84),
    pulls: () => r(60, 24, 34, 60, 10) + r(66, 38, 22, 12, 3, 'glass') + [[57, 36], [97, 36], [57, 72], [97, 72]].map(q => r(q[0] - 4, q[1] - 7, 8, 14, 2, 'dark')).join('') + p('M130 96V14', 'th') + p('M150 94Q150 50 196 26M184 24l12 2-4 12', 'warnl'),
    mudwheel: () => c(78, 54, 38, 'dark') + c(78, 54, 22) + p('M62 66q14 14 32-1l4 8q-18 16-40 2z', 'cof') + p('M200 24q-26 6-52 26M206 40q-26 4-54 20M206 56q-22 2-50 12', 'flow') + r(204, 22, 16, 40, 4, 'mid'),
    padlife: () => dash(r(66, 48, 108, 34, 5) + r(72, 56, 22, 18, 2, 'red') + t(136, 71, '%', 17, 'v')),
    disc: () => c(66, 52, 34, 'mid') + c(66, 52, 11) + r(88, 22, 22, 40, 4, 'red') + p('M150 20h12v64h-12z', 'mid') + r(164, 26, 16, 52, 2, 'act') + r(180, 26, 8, 52, 1, 'dark') + t(172, 100, 'OK', 11) + r(206, 26, 4, 52, 1, 'red') + r(210, 26, 8, 52, 1, 'dark') + bad(212, 98),
    fluid: s => tank2(86, 28, 30, 'lit') + t(44, 62, /DOT 3 或 DOT 4/.test(s) ? 'DOT 3 / 4' : find(s, /DOT \d( LV)?/) || 'DOT', 15, 'v'),
    belt: () => man(80, 28) + p('M70 46L96 82M66 66h32', 'redl') + c(168, 50, 28, 'red') + c(161, 42, 6) + p('M157 50q14 2 10 16h14', 'w') + p('M200 50h10', 'litl'),
    recall: () => car(28, 30, 1.200) + r(152, 18, 56, 74, 5) + p('M162 36h36M162 50h36M162 64h22', 'th') + c(196, 82, 13, 'act') + t(196, 88, '!', 16, 'inv'),
    keycup: () => p('M36 40h64l-8 58H44z') + g(46, 12, key(0, 0), .8) + arrow(20, 14, 44, 34) + c(180, 56, 30, 'mid') + r(174, 32, 12, 48, 6, 'dark') + t(140, 52, '0', 14) + t(222, 52, '2', 14),
    startknob: () => p('M34 10L52 44', 'thick') + r(28, 44, 52, 18, 4, 'dark') + arrow(94, 16, 70, 38) + c(162, 60, 30, 'mid') + r(155, 36, 14, 48, 7, 'dark') + way('M130 26a46 46 0 0 1 64 0M194 12v14h-14') + num(54, 80, 1) + num(116, 66, 2),
    keyreader: () => p('M36 40h64l-8 58H44z') + g(46, 12, key(0, 0), .8) + arrow(20, 14, 44, 34) + c(176, 60, 28, 'mid') + r(169, 38, 14, 44, 7, 'dark') + p('M146 28a44 44 0 0 1 60 0M206 14v14h-14', 'go'),
    startdial: () => c(120, 60, 34, 'mid') + r(112, 34, 16, 52, 8, 'dark') + t(62, 60, '0', 16) + t(178, 60, '2', 16) + way('M84 26a50 50 0 0 1 72 0M156 10v16h-16'),
    ignition: () => c(120, 52, 34, 'dark') + t(120, 50, 'START', 13, 'inv') + t(120, 65, 'STOP', 13, 'inv') + p('M172 52a52 52 0 1 0-16 38M172 38v15h-15', 'go'),
    wiperclean: () => p('M20 90Q120 50 220 90', 'thick') + p('M44 74L150 30', 'thick') + cloth(130, 28) + p('M58 48l22-10', 'go'),
    wiperup: () => p('M20 96Q120 76 220 96', 'thick') + p('M60 88L92 18', 'thick') + p('M80 14L132 34', 'thick') + way('M150 88Q168 60 158 32M148 40l10-9 8 11'),
    wiperswap: s => armup + (/按钮|锁扣|卡扣/.test(s) ? arrow(150, 10, 138, 18) : '') + (/滑|往下|取下|拉出|翻/.test(s) ? (/滑|往下/.test(s) ? arrow(104, 78, 80, 102) : arrow(158, 52, 194, 66)) : ''),
    wiperfit: s => armup + (/滑下来/.test(s) ? arrow(62, 58, 38, 82) + num(34, 50, 1) + num(150, 90, 2) : '') + arrow(/滑下来/.test(s) ? 112 : 202, /滑下来/.test(s) ? 100 : 60, /滑下来/.test(s) ? 136 : 164, /滑下来/.test(s) ? 74 : 44) + t(194, 28, 'click', 14, 'v'),
    wiperban: () => p('M24 94Q120 74 216 94', 'thick') + p('M70 86L110 18', 'thick') + p('M124 24Q150 40 144 74M136 66l8 9 7-10', 'warnl') + p('M140 82l-10-10M150 82l8-14M146 80l2-14', 'l') + ban(190, 38, 20),
    // The windshield from the front: cleaning it, and what water does on it
    glassin: () => shield() + p('M112 34q10 0 16 0l-3 9h-10z', 'dark') + cloth(140, 58) + p('M66 62h52M108 55l10 7-10 7', 'go') + p('M36 98Q120 80 204 98', 'thick'),
    glassout: () => shield() + cloth(150, 40) + bottle(28, 34) + p('M66 66q22-26 60-24', 'go'),
    glasswater: () => shield() + p('M176 6v10M176 22v8M160 8v10M192 8v10', 'flow') + drop(80, 52, .8) + drop(98, 66, .8) + p('M128 40q10 20 2 42M148 40q10 20 2 42M166 44q8 18 4 38', 'flow') + p('M118 28V84', 'th'),
    glassbeads: () => shield() + [[74, 50], [92, 36], [100, 62], [122, 48], [140, 34], [146, 64], [166, 50], [80, 74], [126, 76], [172, 72]].map(q => drop(q[0], q[1], .8)).join(''),
    glasssheet: () => shield('water') + p('M76 44q10 16 2 30M106 36q10 20 2 38M136 36q10 20 2 38M164 44q8 14 3 28', 'w') + yes(212, 26),
    glasspolish: () => shield() + drop(66, 66, .7) + drop(80, 46, .7) + cloth(100, 50) + turn(120, 56, 26) + r(196, 44, 26, 44, 6, 'act') + r(202, 36, 14, 9, 2, 'dark'),
    glasspits: () => shield() + [[80, 48], [96, 66], [112, 40], [124, 60], [152, 44], [166, 66], [90, 78], [140, 74]].map(q => c(q[0], q[1], 1.800, 'dark')).join('') + c(138, 52, 22, 'glass') + p('M154 68l20 22', 'thick') + p('M130 48l5 5M144 56l4-4M134 60h.1', 'l'),
    nightglare: () => shield('dark') + c(92, 58, 7, 'lit') + c(116, 58, 7, 'lit') + p('M92 44V34M80 50l-8-6M80 66l-8 6M116 44V34M128 50l8-6M128 66l8 6M92 72v8M116 72v8', 'litl') + p('M150 86Q160 60 156 40', 'go') + p('M150 48l6-9 6 9', 'go'),
    spray: () => p('M20 94Q120 74 220 94', 'thick') + p('M60 86L160 44', 'thick') + p('M112 84q-10-30-40-40M118 82q0-34 4-52M126 84q14-26 40-32', 'flow'),
    washerfill: () => c(70, 54, 32, 'dark') + p('M52 66q18-14 36 0zM62 52q-4-10-10-12M70 50V34M78 52q4-10 10-12', 'w') + bottle(142, 26, 'water') + arrow(136, 30, 106, 30) + drop(200, 56, 1.300),
    cold: () => bottle(56, 26, 'water') + p('M160 20v68M130 37l60 34M190 37l-60 34M150 26l10 8 10-8M150 82l10-8 10 8', 'flow'),
    noneedle: () => r(54, 50, 54, 22, 6, 'dark') + c(81, 50, 5, 'glass') + p('M140 12L86 48', 'needle') + ban(112, 40, 32),
    lightswitch: () => c(56, 50, 28) + r(52, 25, 8, 24, 3, 'dark') + turn(56, 50, 37) + p('M112 22L100 88', 'th') + p('M126 62L176 46', 'thick') + r(170, 36, 30, 16, 4, 'dark') + turn(186, 44, 21) + t(150, 96, 'AUTO', 12) + p('M196 98a9 9 0 0 1 0-18h7v18zM210 82h10M210 89h10M210 96h10', 'litb'),
    halves: () => [44, 144].map((x, i) => p(`M${x} 24h34q18 0 18 26t-18 26h-34q-14-26 0-52z`, i ? 'b' : 'lit')).join('') + bad(170, 92) + yes(70, 92),
    bulb: () => p('M88 74V60Q66 48 72 30T108 14T140 34T124 60V74z', 'glass') + r(90, 74, 32, 18, 3, 'mid') + p('M98 58l5-16 6 10 6-10 4 16') + r(142, 38, 40, 11, 5) + r(172, 34, 28, 24, 7) + ban(168, 44, 24),
    beams: () => car(8, 44, .9) + p('M94 62L214 84V96L94 70z', 'lit') + p('M94 58L214 14V40L94 62z', 'lit') + ground(94),
    behind: () => r(34, 22, 104, 54, 10) + r(46, 30, 80, 18, 4, 'glass') + r(38, 54, 18, 12, 2, 'red') + r(116, 54, 18, 12, 2, 'lit') + wheel(54, 82, 10) + wheel(118, 82, 10) + man(194, 36) + arrow(178, 50, 146, 56),
    nodrive: () => p('M0 94H240', 'th') + car(50, 44, 1.300, 'mid') + ban(120, 54, 42),
    fusebox: () => r(50, 12, 140, 86, 6, 'dark') + Array.from({ length: 12 }, (_, i) => r(62 + i % 6 * 20, 24 + (i / 6 | 0) * 34, 14, 24, 2, ['red', 'act', 'lit', 'b'][i % 4])).join('') + p('M122 58h14v24h-14z', 'ringo'),
    fuse: () => arrow(120, 84, 120, 30) + [44, 144].map((x, i) => r(x, 18, 52, 40, 5, 'glass') + p(`M${x + 12} 58v28M${x + 40} 58v28`, 'thick') + p(i ? `M${x + 12} 56V38h8M${x + 40} 56V38h-8` : `M${x + 12} 56V40q14-14 28 0v16`, 'l')).join('') + yes(70, 98) + bad(170, 98),
    fusesame: () => arrow(20, 78, 20, 26) + arrow(220, 26, 220, 78) + [36, 148].map(x => r(x, 24, 52, 40, 5, 'act') + t(x + 26, 50, '15', 18, 'inv') + p(`M${x + 12} 64v22M${x + 40} 64v22`, 'thick')).join('') + p('M108 44h20M108 54h20', 'go'),
    allout: () => c(66, 50, 26, 'dark') + t(66, 55, 'OFF', 14, 'inv') + lamp(136, 50, 0) + lamp(176, 50, 0) + p('M122 36l68 28', 'warnl'),
    keyblade: () => key(60, 14) + p('M77 70V100M77 84h8M77 92h6', 'thick') + arrow(110, 70, 110, 98) + r(152, 34, 58, 26, 8) + c(200, 47, 5, 'dark') + p('M118 54h22', 'go'),
    keyopen: s => (/逆时针/.test(s) ? turn(150, 54, 24, -1) : '') + g(70, 54, key(-17, -28), 1, -14) + g(150, 54, r(-17, -28, 34, 56, 12) + c(0, 0, 12, 'mid') + t(0, 5, '+', 15), 1, 14) + p('M98 100L112 66', 'needle') + arrow(98, 24, 74, 10) + arrow(122, 24, 146, 10),
    coin: s => c(94, 52, 32, 'mid') + t(94, 48, '+', 24) + t(94, 68, find(s, /CR\d{4}/), 13) + p('M150 28h52v50h-52z') + c(176, 53, 17, 'glass') + arrow(130, 52, 152, 52),
    child: () => c(66, 50, 20, 'mid') + t(66, 57, '+', 20) + c(160, 40, 14) + p('M138 88q0-32 22-32t22 32z') + ban(66, 50, 32) + p('M112 14V96', 'thick'),
    shiftrel: s => (/撬/.test(s) ? arrow(150, 64, 150, 32) : arrow(120, 8, 120, 36)) + r(50, 30, 90, 60, 8) + p('M94 58V20', 'thick') + c(94, 16, 9, 'dark') + r(112, 40, 16, 12, 2, 'act') + p('M176 14L126 44', 'needle') + p('M176 14l12-7', 'thick'),
    ac: () => c(60, 52, 30) + t(60, 58, 'A/C', 16, 'v') + p('M150 18v68M120 35l60 34M180 35l-60 34', 'flow') + arrow(204, 26, 204, 76),
    // The cover goes back up into place, then air
    putback: () => r(30, 14, 90, 30, 4, 'mid') + r(38, 56, 74, 26, 4) + arrow(132, 84, 132, 34) + p('M156 40q10-8 20 0t20 0M156 56q10-8 20 0t20 0', 'flow'),
    vent: () => r(40, 26, 70, 52, 6) + p('M50 38h50M50 50h50M50 62h50') + p('M122 38q12-8 24 0t24 0M122 52q12-8 24 0t24 0M122 66q12-8 24 0t24 0', 'go'),
    grille: () => r(40, 16, 116, 76, 6) + p(Array.from({ length: 8 }, (_, i) => `M${54 + i * 13} 24v60`).join(''), 'th') + p('M68 40q16-14 26 2-12 14-26-2zM108 62q16-14 26 2-12 14-26-2z', 'leaf') + arrow(166, 54, 208, 54),
    glove: () => p('M30 20H210V48H30z') + p('M60 48H180L170 88H70z') + r(112, 56, 16, 6, 2, 'dark') + arrow(198, 58, 198, 94),
    // The cabin filter is drawn where it is on this car (places.js). When that is not known, only the filter is drawn.
    glovefilter: (s, m) => { const at = m && !m.steam && Places().of(m, 'cabin').at; return at === 'foot' ? D.footfilter(s) : at === 'frunk' ? D.frunkfilter(s) : m && at !== 'glove' ? filter(89, 34) + p('M40 36q14 8 0 18t0 18M62 36q14 8 0 18t0 18M176 36q14 8 0 18t0 18M198 36q14 8 0 18t0 18', 'th') : D.behindglove(s); },
    footfilter: s => p('M34 14V92H150', 'thick') + p('M34 14q40-4 66 10v18', 'thick') + r(46, 48, 40, 32, 3, 'dark') + filter(136, 28) + (OUT.test(s) ? arrow(96, 82, 146, 82) : arrow(146, 82, 96, 82)),
    frunkfilter: s => car(24, 42, 1.3) + p('M128 58L150 22', 'thick') + filter(156, 42) + (OUT.test(s) ? arrow(132, 96, 176, 96) : arrow(176, 96, 132, 96)),
    behindglove: s => r(38, 16, 90, 76, 4) + r(50, 30, 66, 34, 3, 'dark') + filter(136, 28) + (/取出|拉出|抽出|取下|拉下/.test(s) ? arrow(122, 82, 166, 82) : arrow(166, 82, 122, 82)),
    up: s => {
      const way = /朝车尾/.test(s) ? 'rear' : /朝下/.test(s) ? 'down' : /朝车厢/.test(s) ? 'in' : /UP/.test(s) ? 'up' : 'same';
      if (way === 'same') return [30, 148].map(x => filter(x, 44) + p(`M${x + 31} 38V12M${x + 21} 21l10-10 10 10`, 'go')).join('') + p('M110 58h20M110 68h20', 'go');
      if (way === 'rear') return filter(30, 35) + arrow(61, 24, 31, 24) + car(126, 36, 1.1) + arrow(196, 90, 134, 90);
      return filter(60, 35) + (way === 'up' ? p('M91 29V6M81 15L91 5l10 10', 'go') + t(158, 62, 'UP', 24, 'v') : way === 'down' ? p('M91 80v24M81 95l10 10 10-10', 'go') + p('M160 22v60M144 66l16 17 16-17', 'thick') : p('M130 55h34M154 45l10 10-10 10', 'go') + r(176, 30, 20, 34, 7, 'mid') + r(172, 64, 42, 14, 6, 'mid'));
    },
    filters: () => filter(32, 28) + yes(63, 88) + filter(146, 28, 'mid') + c(160, 40, 4, 'dark') + c(180, 54, 5, 'dark') + c(196, 38, 3, 'dark') + p('M168 60q8-8 14 1', 'leaf') + bad(177, 88),
    airbox: () => r(54, 50, 96, 42, 5, 'dark') + p('M54 50L62 20H150L150 50', 'b') + filter(74, 40) + p('M150 70h30q14 0 14-16V30', 'thick') + arrow(104, 34, 104, 8),
    boxwipe: () => r(40, 44, 110, 48, 5, 'dark') + r(48, 52, 94, 34, 3, 'mid') + cloth(74, 56) + p('M166 40q18 24 0 46', 'go'),
    boxshut: () => r(54, 50, 96, 40, 5, 'dark') + r(50, 34, 104, 18, 4) + r(60, 46, 10, 14, 2, 'act') + r(134, 46, 10, 14, 2, 'act') + arrow(102, 4, 102, 30) + yes(186, 60),
    defrost: () => p('M50 84Q56 30 120 26T190 84z', 'glass') + p('M90 92q-8-10 0-20t0-20M120 92q-8-10 0-20t0-20M150 92q-8-10 0-20t0-20', 'go'),
    fresh: () => car(40, 40, 1.450) + p('M20 20Q50 6 84 44M74 40l11 5-1-12', 'go') + p('M192 34q14 8 4 24', 'th') + ground(98),
    mats: () => r(46, 34, 60, 46, 6, 'mid') + drop(66, 52, .8) + drop(86, 60, .8) + arrow(114, 56, 152, 40) + p('M168 20q8 6 0 14M184 20q8 6 0 14', 'th') + r(158, 44, 44, 34, 4),
    sheet: () => car(50, 14, 1.500) + ground(72) + p('M58 86H188L202 100H44z') + drop(110, 80, .6) + clock(216, 34, '', 13),
    puddle: s => { const k = /机油|棕|黑/.test(s) ? 'oil' : /制动液|淡黄/.test(s) ? 'lit' : /蓝|绿|橙|[有带]颜色|玻璃水/.test(s) ? 'cool' : 'water'; return car(54, 14, 1.450) + ground(70) + p('M66 88q20-10 58-5t44 6-40 8-62-9z', k) + drop(k === 'lit' ? 156 : 100, 76, .8, k) + (k === 'water' ? yes(204, 86) : k === 'lit' ? bad(204, 86) : ''); },
    // Smoke or a burning smell from under a car.
    carburn: () => ground(98) + car(70, 34, 1.35) + p('M120 93q8-6 0-12t0-12M138 93q8-6 0-12t0-12', 'redl') + p('M40 70q-10-8 0-16t0-16M54 74q-10-8 0-16t0-16', 'redl'),
    fumes: () => p('M52 92V34q0-10 10-10h26v68z', 'mid') + r(58, 32, 24, 16, 2, 'glass') + p('M88 44h8q8 0 8 10v18') + p('M170 84q-24-6-18-28 8 6 10-2 2-16 16-22-2 14 8 22 12 20-16 30z', 'red') + ban(168, 58, 38),
    lever: () => dash('') + r(86, 60, 62, 20, 4, 'dark') + p('M100 76L74 96', 'thick') + arrow(50, 84, 34, 100),
    latch: () => p('M30 34Q120 12 210 34', 'thick') + p('M30 64Q120 50 210 64V94H30z') + p('M106 60V42h24', 'thick') + arrow(150, 46, 176, 46) + p('M196 58V40', 'go'),
    shut: () => hood(120, 48, 0) + arrow(80, 8, 80, 32) + yes(196, 80),
    press: () => hood(120, 48, 0) + arrow(64, 6, 64, 30) + arrow(98, 6, 98, 30) + yes(196, 80),
    lift: () => hood(120, 52, 0) + arrow(70, 44, 70, 14) + r(184, 40, 28, 24, 4, 'dark') + p('M190 40v-8q8-12 16 0v8'),
    record: () => phone(56, 26) + c(72, 50, 8, 'red') + p('M104 54h6v-14h6v28h6v-42h6v56h6v-34h6v20h6v-10h8', 'go'),
    cv: () => c(120, 54, 36) + c(120, 54, 9, 'dark') + p('M120 45V20M112 60L90 74M128 60l22 14') + turn(120, 54, 48) + p('M196 30l8 8M206 50h10M198 72l8-6', 'warnl'),
    exhaust: () => p('M20 46H90q12 0 12-12h64q12 0 12 14t-12 14h-64q-4 6-12 6H20z', 'mid') + p('M178 48h26', 'thick') + p('M56 78q-8 10 0 18M72 78q-8 10 0 18', 'warnl') + p('M210 40q10-6 14 4M210 54q10 6 14-2', 'th'),
    charge: s => { const swap = /换一/.test(s), out = /拔(下|出)来|停一晚|不要一直插/.test(s) || swap, into = /插(上|到底|稳|紧)|慢充|先充电|一直插着充电，/.test(s) || swap, both = out && into; return r(34, 30, 52, 50, 10, 'dark') + c(52, 48, 5) + c(68, 48, 5) + c(60, 64, 5) + (out ? arrow(100, both ? 40 : 55, 136, both ? 40 : 55) : '') + (into ? arrow(136, both ? 72 : 55, 100, both ? 72 : 55) : '') + (both ? num(118, 24, 1) + num(118, 90, 2) : '') + r(144, 32, 44, 46, 10) + p('M188 55h30', 'thick') + p('M168 40l-8 16h10l-6 14', 'litl'); },
    chargelamp: s => { const hue = { 白: 'b', 蓝: 'water', 绿: 'ok', 红: 'red', 橙: 'lit' }, list = [...new Set((s.match(/[白蓝绿红橙](?=色)/g) || []))]; return r(28, 22, 60, 66, 12, 'dark') + c(58, 46, 12) + r(52, 70, 12, 8, 3, list.length === 1 ? hue[list[0]] : 'b') + list.map((k, i) => c(116 + i * 26, 55, 10, hue[k])).join(''); },
    hotplug: () => wall(70, 28) + p('M124 30q8 8 0 16t0 16M138 30q8 8 0 16t0 16', 'redl') + ban(90, 52, 38) + person(188, 40),
    wheels: s => c(94, 54, 40) + c(94, 54, 28) + c(76, 54, 6, 'act') + c(112, 54, 6, 'act') + arrow(28, 54, 62, 54) + arrow(160, 54, 126, 54) + (amount(s) ? clock(204, 40, amount(s)) : ''),
    range: () => r(46, 36, 100, 40, 8) + r(146, 48, 8, 16, 2, 'dark') + r(52, 42, 44, 28, 4, 'ok') + p('M192 20v64M166 36l52 32M218 36l-52 32', 'flow'),
    app: () => phone(60, 26) + p('M70 50h12M70 58h12', 'go') + arrow(100, 54, 130, 54) + person(170, 34),
    card: () => r(48, 34, 74, 46, 6, 'dark') + p('M58 48h22', 'w') + p('M134 40q10 16 0 32M146 34q14 22 0 44', 'go') + r(172, 14, 18, 82, 4, 'mid'),
    // Front of a car with no power: the small cover below the headlight is off and its two wires go to a jump pack.
    nosepower: () => p('M14 22Q60 14 96 30L104 40V92H14z') + p('M72 34q18 0 28 10l-4 6q-14-6-26-6z', 'lit') + r(72, 62, 20, 16, 3, 'dark') + p('M80 68C104 50 130 40 160 46', 'redl') + p('M84 74C110 84 134 84 160 72', 'thick') + r(160, 32, 56, 52, 6, 'act') + t(168, 54, '+', 17, 'inv') + t(168, 78, '−', 17, 'inv') + t(184, 65, '12V', 14, 'inv'),
    frunk: () => arrow(30, 52, 30, 16) + hood(110, 58, 1) + r(62, 46, 34, 18, 3, 'act'),
    crash: () => ground(92) + p('M20 42H176V54H20z', 'dark') + p('M92 92l16-26 10 10 10-14 12 30z', 'mid') + p('M100 60l-10-8M116 58v-12M134 60l10-8', 'warnl') + man(212, 48),
    outside: () => ground(94) + car(20, 52, 1) + man(182, 48) + arrow(126, 66, 156, 66) + p('M196 14h30v34h-30z', 'th') + bad(212, 58),
    sealant: () => c(74, 52, 36, 'dark') + c(74, 52, 18) + p('M110 52h24', 'thick') + r(134, 34, 60, 42, 6) + gauge(154, 54, 11, 20) + bottle(196, 28),
    hole: () => c(84, 54, 40, 'dark') + c(84, 54, 20) + c(118, 34, 8, 'red') + bad(150, 24) + phone(180, 30)
  };

  // Which drawing goes with which words. The first rule that fits wins; id narrows a rule to some answers, cat to a section.
  const R = [
    // --- changing the group gasket, and emptying a dripping hot water wand
    // --- making a good cup, grounds in it, foam and water
    ['coffee', 'beanbag', /^买袋子上/, /^beans$/], ['coffee', 'beanjar', /^一次只买/, /^beans$/], ['coffee', 'dose', /^每次称/, /^beans$/], ['coffee', 'finer', /^同一袋/, /^beans$/], ['coffee', 'note', /^换了一袋/, /^beans$/], ['coffee', 'burr', /^新鲜豆子/, /^beans$/],
    ['coffee', 'flush', /^先放一杯/, /^store$/], ['coffee', 'off', /^关机，拔掉/, /^store$/], ['coffee', 'tray', /^倒空水箱/, /^store$/], ['coffee', 'nofreeze', /^直立放/, /^store$/], ['coffee', 'tank', /^再用时/, /^store$/],
    ['coffee', 'warm', /^预热机器/, /^dial$/], ['coffee', 'dose', /^用双份粉碗/, /^dial$/], ['coffee', 'tamp', /^把粉铺平/, /^dial$/], ['coffee', 'shottime', /^按开始的同时/, /^dial$/], ['coffee', 'finer', /^看时间：25/, /^dial$/], ['coffee', 'tbitter', /^时间对了再尝/, /^dial$/], ['coffee', 'groupbrush', /^不装手柄，放水几秒/, /^cupgrounds$/], ['coffee', 'cloth', /^擦净粉碗边缘/, /^cupgrounds$/], ['coffee', 'dose', /^粉放少一点/, /^cupgrounds$/], ['coffee', 'holes', /^把粉碗对着灯/, /^cupgrounds$/], ['coffee', 'coarser', /^还有渣，研磨/, /^cupgrounds$/], ['coffee', 'milk', /^奶缸倒冷牛奶/, /^froth$/], ['coffee', 'milktip', /^喷嘴刚好没入/, /^froth$/], ['coffee', 'milkspin', /^奶涨起来/, /^froth$/], ['coffee', 'milkhot', /^缸底烫手/, /^froth$/], ['coffee', 'milktap', /^在桌上轻敲/, /^froth$/], ['coffee', 'cloth', /^立刻用湿布/, /^froth$/], ['coffee', 'off', /^关机拔电，倒掉/, /^water$/], ['coffee', 'tankwipe', /^用温水加洗洁精/, /^water$/], ['coffee', 'tankfilter', /^滤芯到期/, /^water$/], ['coffee', 'water', /^用过滤后的/, /^water$/], ['coffee', 'rinse', /^不装咖啡放掉/, /^water$/], ['coffee', 'tank', /^以后每天换新水/, /^water$/],
    ['coffee', 'pry', /^用竹签清掉/, /seal/], ['coffee', 'soapwash', /温肥皂水/, /seal/], ['coffee', 'worn', /取出旧密封圈/, /seal/], ['coffee', 'gasket', /^装回分水网/, /seal/], ['coffee', 'atwand', /^热水棒在滴/, /wanddrip/], ['coffee', 'knob', /让热水全部流完/, /wanddrip/], ['coffee', 'knob', /旋钮转到出蒸汽的位置/, /descale/],
    // --- never show the thing the words forbid
    ['coffee', 'badsocket', /不要换到没有漏电/], ['car', 'tow', /^漏水、风扇不转/], ['car', 'nocold', /不要用最冷/], ['car', 'fumes', /持续有汽油味/], ['coffee', 'attach', /必须配专用的喷嘴配件/],
    ['car', 'nightglare', /^正在开车/, /glare/], ['car', 'glassin', /玻璃内侧/, /glare/], ['car', 'glassout', /洗外侧/, /glare/], ['car', 'glasswater', /清水怎么流/, /glare/], ['car', 'glasspolish', /去油膜膏/, /glare/], ['car', 'glasspits', /麻点/, /glare/],
    ['car', 'fumes', /^停着的车有汽油味/, /thirsty/], ['car', 'millamp', /^发动机故障灯亮/, /thirsty/], ['car', 'tirecheck', /^停车 3 小时/, /thirsty/], ['car', 'roofload', /车顶/, /thirsty/], ['car', 'fastdrive', /急加速/, /thirsty/], ['car', 'hotwheel', /一个车轮特别热/, /thirsty/], ['car', 'tripcalc', /里程清零/, /thirsty/], ['car', 'call', /维修店/, /thirsty/],
    ['car', 'hotcap', /不要打开副水箱盖/], ['car', 'nospill', /不要把玻璃水洒到/], ['car', 'chargelook', /有异物就不要充电/], ['car', 'nodrive', /不要继续赶路/], ['car', 'tow', /^再次过热/],
    ['car', 'dimlights', /^看车内灯和大灯/], ['coffee', 'groupbrush', /^清洁(冲煮头和)?分水网|^清洁冲煮头/],
    // --- hybrids and electric cars with a start button
    ['car', 'nohv', /^不要碰橙色线缆/], ['car', 'readylamp', /^出现 READY|看仪表有没有 READY/], ['car', 'keyslot', /钥匙放进/, /nostart|key/], ['car', 'fobstart', /用钥匙.{0,6}碰一下启动键|直接用钥匙去按启动键/], ['car', 'keyopen', /^换电池：取出机械钥匙/, /key/], ['car', 'charge', /^高压电池快没电了/, /nostart/],
    ['car', 'chargelook', /看充电口和插头里/, /charging/], ['car', 'replug', /^蓝色闪烁：拔下|故障灯亮着，就拔掉/, /charging/], ['car', 'charge', /^对正后用力插|^换一个充电桩/, /charging/], ['car', 'screen', /定时充电：|^在等定时：到仪表/, /charging/],
    ['car', 'jumpred', /^红线：取下前备箱/, /jump/], ['car', 'nail', /钉子先不要拔/], ['car', 'markok', /从壶身外面看|两个冷却液壶/, /coolantlow/], ['car', 'wiperfit', /^装回去，推到卡住/, /wipers/],
    ['car', 'shut', /放低引擎盖|前边缘，确认锁住/, /hoodopen/], ['car', 'lever', /开盖拉手，引擎盖会弹开/, /hoodopen/], ['car', 'lift', /^抬起引擎盖|用支撑杆撑住|走到车头，抬起/, /hoodopen/], ['car', 'gear', /^拔掉充电枪，关闭车辆。打开副驾驶/, /cabinfilter/],
    ['car', 'app', /提示并拍下来/, /hvinfo/], ['car', 'drip', /车底漏出液体/, /hvinfo/], ['car', 'drive', /每隔几个月也要开/, /hvinfo/], ['car', 'hum', /嗡声越大/, /enginenoise/], ['car', 'lightswitch', /^关闭车辆再启动/, /headlight/],
    ['car', 'acoff', /^关窗，车速/, /range/], ['car', 'charge', /一直插着充电|给高压电池保温/, /range/], ['car', 'screen', /EV 页面|能耗页面|Energy Usage/, /range/],
    // --- Audi and Porsche: oil on a screen, a key spot, and a start switch to turn
    ['car', 'oiladd', /油位条低于|按屏幕显示的量|按显示的量补/, /oilcheck|oillight/], ['car', 'screen', /“Wiper change”/], ['car', 'oilscreen', /“Oil level”|不要为了看油位|重新看油位|仪表屏幕上打开机油油位|再查一次机油油位/, /oilcheck|oillight|overheat/], ['car', 'drip', /车底有没有漏油/, /oillight/],
    ['car', 'fobstart', /一面贴住启动键/], ['car', 'startpress', /启动键变成常亮/], ['car', 'keyopen', /撬开上盖/], ['car', 'keyslot', /钥匙感应处/], ['car', 'keycup', /杯架/], ['car', 'keyblade', /往上推出机械钥匙/], ['car', 'keyopen', /拉出电池架|撬开钥匙外壳/], ['car', 'coin', /把电池架推回去/],
    // --- pre-heated or screen-only models, outside power, and wiper service positions
    ['car', 'supply', /^准备 12V 外接电源/], ['car', 'towport', /拖车钩盖板/], ['car', 'leads', /红线到红线/], ['car', 'charge', /^通电后仍不能挂挡|插上充电枪，充到/], ['car', 'replug', /从墙上插座拔下/],
    ['car', 'jumprun', /^(救援车怠速|启动你的车)/, /jump/], ['car', 'jumpoff', /先拆你车的黑线/], ['car', 'batttest', /12V 系统(可能|没电)|12V 系统没电/],
    ['car', 'oiladd', /屏幕提示加|只加屏幕写的量|^到下限就加/], ['car', 'oilscreen', /油位.{0,14}读数|(屏|页面).*看油位|^没有加油提示|^再测一次/, /oilcheck/],
    ['car', 'newrear', /新的装在后轮/], ['car', 'ventclear', /进气口散热/], ['car', 'capless', /没有油箱盖要拧|无盖式/],
    ['car', 'grille', /散热器前面/], ['car', 'chock', /垫木/], ['car', 'wheels', /方向盘最外侧/], ['car', 'filters', /^脏了或破了/], ['car', 'glove', /箱门右侧/], ['car', 'glovefilter', /里面的盖板|进气口盖板/], ['car', 'keyopen', /撬开外壳/], ['car', 'twokeys', /备用钥匙试/], ['car', 'keyblade', /^取出机械钥匙/], ['car', 'tempgauge', /^几分钟后还不下降|水温警告灯熄灭后/], ['car', 'allout', /提示关闭发动机，|^关闭点火，雨刮|把点火关掉再打开|打开电源再关掉/],
    ['car', 'armdown', /先把(两支)?雨刮臂放回/], ['car', 'book', /^更换前看手册/], ['car', 'screen', /在中控屏的功能页打开雨刮/], ['car', 'stalk', /MIST|(开关|按钮).*(停到|停在|回到原位)|开一下雨刮/, /wipers/], ['car', 'wiperswap', /^按住雨刮片顶部|^稍微转动旧片/], ['car', 'app', /拍下(屏幕上的)?提示/], ['car', 'brakeoff', /驻车制动已完全松开/],
    // --- words that a broader rule below would read wrongly
    ['car', 'flat', /^防爆胎/], ['car', 'loosen', /拧松(约|半圈|一到两圈)/], ['car', 'swap', /装上备胎/], ['car', 'hole', /洞大于/], ['car', 'grille', /散热网/], ['car', 'wheels', /滚轮/], ['car', 'softpedal', /踩踏板/], ['car', 'behind', /^(请人看|看)刹车灯/], ['car', 'reset', /重置保养/], ['car', 'fluid', /制动液壶液位/],
    ['car', 'brakeamber', /只有黄色的刹车灯/, /brakelight/], ['car', 'level', /停在平地/, /oillight/], ['car', 'book', /是否先怠速|^更换前看手册/], ['car', 'handbrake', /应急解锁，操作前/], ['car', 'tow', /^需要拖车/], ['car', 'call', /^(仍然不冷|仍不行，请|即使应急解锁)/], ['car', 'refill', /低就补|低了就?补|低于下限/, /overheat|coolantlow/], ['car', 'batttest', /低压电瓶可能没电|多半是电瓶没电/], ['car', 'posts', /接点，负极/], ['car', 'wiperdown', /^先放下/], ['car', 'hoodcool', /发动机放凉再加/], 
    ['coffee', 'wait', /不用拔电/], ['coffee', 'nolock', /有压力喷出|不要伸手去扶/], ['coffee', 'wait', /^等水完全停下/], ['coffee', 'flush', /慢慢取下手柄，空放/], ['coffee', 'worn', /^放凉后检查密封圈/], ['coffee', 'lock', /把手柄装正/], ['coffee', 'dose', /^减少粉量/], ['coffee', 'call', /还是会松/], ['coffee', 'switch', /总开关，确认/], ['coffee', 'book', /^(先看|查)手册/], ['coffee', 'drainvalve', /DESCALE ACCESS/], ['coffee', 'call', /就联系经销商或维修点检查|怀疑已经结垢/], ['coffee', 'water', /水质要求/], ['coffee', 'seat', /取出水箱再装|取出水箱重新装/], ['coffee', 'container', /^开机，从蒸汽棒/], ['coffee', 'paddle', /拨杆完全放到底/], ['coffee', 'wait', /等温度回到|磨豆灯快闪.{0,8}停 ?10/], ['coffee', 'gasket', /^装上新圈/], ['coffee', 'dryoff', /^擦干(屏幕|面板)/], ['coffee', 'brush', /^结束后冲净/], ['coffee', 'burr', /清理磨豆腔/], ['coffee', 'hold', /选 FLUSH/], ['coffee', 'off', /关机，拔掉电源/], ['coffee', 'flush', /流过冲煮头|^做一两杯|滚水和蒸汽/], ['coffee', 'knob', /旋钮转到除垢位置/], ['coffee', 'normal', /是正常|属于正常/],
    ['coffee', 'temp', /^温度在闪/, /buttons/], ['coffee', 'call', /^数字 0[1-5]/, /buttons/], ['coffee', 'lamps', /^普通款|^TCA 款|^(ON|READY|电源|咖啡温度)[^，。]{0,6}灯(亮|不亮)|^(较新的款式：)?红灯/, /buttons/], ['coffee', 'lamps', /^(“[^”]+”( ?[+和] ?“[^”]+”)*键?(交替|一直)?闪|闪烁：|常亮：|全部常亮|开关外圈闪)/], ['coffee', 'temp', /数字.{0,4}闪/],
    // --- car: safety first
    ['car', 'fumes', /汽油味|明火/], ['car', 'crash', /底盘.{0,4}(刚)?被撞/, /leaks/], ['car', 'outside', /底盘被撞/], ['car', 'noneedle', /不要用针/],
    ['car', 'hotplug', /发烫/, /charging/], ['car', 'mix', /^不同类型|^不要混/], ['car', 'nodrive', /不要上路/, null, 1],
    ['car', 'app', /手机 ?App/], ['car', 'card', /钥匙卡/], ['car', 'app', /手机钥匙/], ['car', 'app', /(在|到) ?App ?里/, null, 1],
    // jump
    ['car', 'nosepower', /大灯下方有个小盖/], ['car', 'frunk', /前备箱/], ['car', 'twocars', /两台车(都)?.{0,4}(熄火|关闭)/, /jump/], ['car', 'jumpoff', /拆线/, /jump/], ['car', 'jumpblack', /^黑线/, /jump/], ['car', 'jumpred', /^红线/, /jump/], ['car', 'jumpother', /红线到|锂电池/, /jump/], ['car', 'jumprun', /(启动|^)救援车/, /jump/], ['car', 'screen', /屏幕亮起/, /jump/], ['car', 'ignition', /打火不要超过/], ['car', 'batttest', /电瓶/, /jump/],
    // wheels and tires
    ['car', 'star', /对角顺序|交叉|螺母.{0,8}拧|套筒/, /flat|vibration|tread/, 1], ['car', 'star', /螺母是否拧紧|装回车轮/], ['car', 'loosen', /拧松/], ['car', 'jack', /千斤顶只/], ['car', 'chock', /挡住/], ['car', 'swap', /装上备胎/], ['car', 'spare', /小备胎/], ['car', 'hole', /洞大于/], ['car', 'sealant', /补胎套装|补胎液/], ['car', 'tgauge', /psi/], ['car', 'drive', /补好后/],
    ['car', 'penny', /硬币|美分头朝下/], ['car', 'treadbar', /指示条/], ['car', 'sidewall', /胎侧有没有|鼓包/], ['car', 'dot', /DOT 后/], ['car', 'rotate', /换位/], ['car', 'align', /四轮定位/, /tread/], ['car', 'flat', /瘪掉/], ['car', 'nail', /补胎店|掉气/], ['car', 'tgauge', /胎压计|冷胎|四个轮胎/], ['car', 'doorlabel', /门框/], ['car', 'warnlamp', /再常亮/, /tpms/], ['car', 'drive', /开一(小)?段/, /tpms/],
    ['car', 'align', /平直/], ['car', 'disc', /踩刹车才抖|刹车时跑偏|刹车片|刹车盘/], ['car', 'sidewall', /左右轮胎/], ['car', 'shake', /才抖|抖动/],
    // stopping and calling for help
    ['car', 'screen', /打开屏幕上的 Energy|Sentry Mode|Gear Guard/, /range/], ['car', 'acoff', /空调调小/, /range/], ['car', 'charge', /停一晚/, /range/],
    ['car', 'markok', /加 .*到标记处为止/, /coolantlow/], ['car', 'reserve', /加水口里/, /coolantlow/], ['car', 'hotcap', /热就不要开盖/, /coolantlow/], ['car', 'refill', /盖紧盖子/, /coolantlow/],
    ['car', 'steamhood', /^(看到蒸汽|有蒸汽|安全停车。看到蒸汽)/], ['car', 'heater', /暖风/], ['car', 'hotcap', /^(不要打开热|等发动机完全放凉。不要打开热|完全放凉。不要)/], ['car', 'fan', /风扇/], ['car', 'tempgauge', /指针|水温表|过热提示|提示再出现|警告还在/], ['car', 'tow', /叫拖车|需要拖车/, /oillight|overheat|brakelight/], ['car', 'refill', /低就补|低了就?补|加入|补 |补[A-Z]|补.{0,12}冷却液/, /overheat|coolantlow/], ['car', 'reserve', /副水箱/], ['car', 'drip', /漏水|液体滴落/, /overheat|coolantlow/], ['car', 'hotcap', /不要打开热/], ['car', 'wait', /怠速/, /overheat/], ['car', 'ignition', /重新启动/, /overheat/],
    ['car', 'roadside', /停到|停车|停在|减速|打双闪/, /flat|overheat|battlight|vibration|mil|oillight$|brakelight|pull/, 1],
    // electric cars: the front trunk, and coolant that only the maker handles
    ['car', 'press', /双手按在引擎盖/, /hoodopen/], ['car', 'shut', /把引擎盖放低|都不在缝里|和车身齐平/, /hoodopen/], ['car', 'lift', /向上提前边缘/, /hoodopen/], ['car', 'batttest', /可能是(低压电池|12V 电瓶)没电/, /hoodopen/], ['car', 'frunk', /前备箱(键|的“Open”)/, /hoodopen/],
    ['car', 'puddle', /带颜色的液体/, /coolantlow/], ['car', 'hotcap', /不要自己打开冷却液壶/, /coolantlow/], ['car', 'tempgauge', /温度表变红/, /coolantlow/],
    // oil
    ['car', 'oilleak', /经常需要补油/], ['car', 'tow', /补油后仍亮/], ['car', 'oiladd', /就补|加入/, /oil/], ['car', 'level', /平地/], ['car', 'dip', /油尺|再量/], ['car', 'dip', /查(一下)?机油/],
    // dash and lamps
    ['car', 'gear', /挡位|踩住刹车(再|换)|再换挡|换挡按钮|挂 P$|挂 P。/, /nostart|shift|screen/], ['car', 'fobstart', /贴近启动|钥匙贴近|顶住启动键/], ['car', 'halves', /车内灯和大灯/], ['car', 'fuelgauge', /油表/], ['car', 'acoff', /关掉空调/, /battlight/], ['car', 'app', /^停好后拍下灯/, /battlight/], ['car', 'battlamp', /也不要关掉电源/, /battlight/], ['car', 'battlamp', /熄火后可能|不要随意熄火/], ['car', 'call', /联系维修人员|联系经销商|^让|叫道路救援|叫救援|联系道路救援/],
    ['car', 'warnlamp', /^灯(在闪|仍|还)|ABS|开几天灯才|就绪灯/], ['car', 'gascap', /拧到听见|拧紧/, /mil|gascap/], ['car', 'call', /不要自己插读码器/, /mil/], ['car', 'drive', /^灯常亮而车/, /mil/], ['car', 'obd', /故障码|读码器|OBD/], ['car', 'capseal', /密封圈/], ['car', 'gascap', /油箱盖/],
    ['car', 'brakeoff', /驻车制动.{0,6}松开/, /brakelight/], ['car', 'handbrake', /驻车制动/, /brakelight|shift/], ['car', 'softpedal', /踩踏板/], ['car', 'fluid', /制动液/, /brakelight/], ['car', 'belt', /安全带/], ['car', 'recall', /召回/], ['car', 'ignition', /重新启动/],
    // brakes, noise
    ['car', 'normal2', /雨后/], ['car', 'ear', /送修时说明/], ['car', 'beltnoise', /皮带/, /enginenoise/], ['car', 'fan', /散热网/, /enginenoise/], ['car', 'cv', /转弯/], ['car', 'exhaust', /排气/, /enginenoise/], ['car', 'record', /录下/], ['car', 'shake', /嗡嗡/],
    // wipers and washer
    ['car', 'wiperban', /弹回玻璃，会|时不要开雨刮/], ['car', 'screen', /屏幕|控制 >|MIST|维修模式/, /wipers|cabinfilter|nostart|headlight|hvinfo|charging|screen/, 1], ['car', 'wiperfit', /装上|换上/, /wipers/], ['car', 'wiperclean', /湿布|胶条/, /wipers/], ['car', 'wiperswap', /卡扣|锁扣|滑/, /wipers/], ['car', 'spray', /试刮|放回/, /wipers/], ['car', 'wiperup', /雨刮/, /wipers/], ['car', 'allout', /通电|关闭/, /wipers/],
    ['car', 'cold', /防冻型/], ['car', 'ear', /水泵声/], ['car', 'washerfill', /加满玻璃水|玻璃水|喷水标志/, /washer/],
    // lights and fuses
    ['car', 'lightswitch', /灯光(开关|设置)/], ['car', 'fuse', /金属丝/], ['car', 'fusesame', /安培/], ['car', 'allout', /关闭车辆电源、大灯/], ['car', 'fusebox', /保险丝/], ['car', 'halves', /只有一(边|个)/], ['car', 'bulb', /灯泡/], ['car', 'beams', /近光/], ['car', 'behind', /站在车后|刹车灯/], ['car', 'call', /又断/],
    // key and shifter
    ['car', 'keyblade', /机械钥匙打开/], ['car', 'keyopen', /撬开外壳/], ['car', 'coin', /CR\d|新电池：/], ['car', 'child', /误吞/], ['car', 'shiftrel', /解锁(钮|孔|)|撬开|插进孔/, /shift/], ['car', 'batttest', /电瓶|没有电/], ['car', 'call', /经销商/, /key|shift/],
    // air
    ['car', 'ac', /温度调到最低|A\/C，它/], ['car', 'defrost', /除雾/], ['car', 'fresh', /内循环|外部空气|开窗/], ['car', 'mats', /脚垫/], ['car', 'grille', /散热网/], ['car', 'call', /技师|经销商检查和/], ['car', 'vent', /风量/, /acwarm|cabinfilter/], ['car', 'up', /方向装入|“UP”|箭头|方向和旧/, /cabinfilter/], ['car', 'putback', /^(装回|全部装回|按相反顺序装回)/, /cabinfilter/], ['car', 'vent', /开风试/], ['car', 'glovefilter', /滤芯/, /cabinfilter/], ['car', 'glove', /手套箱|面板|座椅/, /cabinfilter/],
    ['car', 'boxwipe', /擦净盒子/], ['car', 'filters', /换新的|不要用水洗|同型号的。湿/, /airfilter/, 0], ['car', 'boxshut', /装入|装回/, /airfilter/], ['car', 'obd', /读码器/], ['car', 'airbox', /滤芯|卡箍/, /airfilter/],
    // leaks, hood
    ['car', 'sheet', /纸板/], ['car', 'puddle', /清水|液体|油液/, /leaks/], ['car', 'gear', /挂 P/, /hoodopen/], ['car', 'lever', /引擎盖开关/], ['car', 'latch', /第二道锁扣/], ['car', 'shut', /再放下引擎盖/], ['car', 'lift', /向上提/],
    // electric
    ['car', 'charge', /插头没插到底/], ['car', 'chargelamp', /^(看灯|红色|蓝色常亮|橙色)/], ['car', 'screen', /关闭电源/], ['car', 'wheels', /滚轮/], ['car', 'wait', /松手等/], ['car', 'range', /续航/], ['car', 'gear', /挂 P/], ['car', 'frunk', /接线点/],
    ['car', 'roadside', /停到|停车|减速/], ['car', 'tow', /拖车/], ['car', 'call', /经销商|维修|救援|送修|送检|客服|联系/], ['car', 'fluid', /制动液/],

    // --- coffee: danger and people first
    ['coffee', 'vinegar', /不要用醋/], ['coffee', 'nodescale', /不要自己(除垢|把除垢剂)|^不要把除垢剂/], ['coffee', 'strip', /插线板|延长线|不要换到没有/], ['coffee', 'off', /焦味|不要再通电|立即停用|拔掉同一线路/], ['coffee', 'stone', /石子|异物/], ['coffee', 'off', /马上停止研磨/],
    ['coffee', 'breaker', /断路器/], ['coffee', 'water', /蒸馏水|纯水|过滤水|经过过滤|硬度/], ['coffee', 'call', /^(仍|还不|都试|4|除垢后|换了|声音继续|按键没反应，拔电等一分钟再开。仍)[^。]*(送修|联系|客服|更换|维修)|^(还没到|联系|告诉|具体步骤|每年|先请)|联系维修人员|就绪灯状态仍/],
    ['coffee', 'gasket', /，取下分水网|按原来的朝向装回/, /screen/], ['coffee', 'soapwash', /肥皂水/, /screen/], ['coffee', 'blind', /盲碗/, /screen/], ['coffee', 'groupwipe', /湿布擦净冲煮头|湿布或软刷/], ['coffee', 'brush', /用刷子刷/, /screen/], ['coffee', 'flush', /热水冲洗/, /screen/], ['coffee', 'nozzle', /喷嘴/], ['coffee', 'milk', /奶温|奶缸|牛奶太烫/], ['coffee', 'worn', /检查密封圈|密封圈(平整|可能)|网面破损|磨损了/], ['coffee', 'pry', /撬出|旧碎屑/], ['coffee', 'gasket', /密封圈时|按原顺序装回/], ['coffee', 'off', /拔(掉)?电/, null, 1],
    ['coffee', 'scale', /称重/], ['coffee', 'finer', /调细/], ['coffee', 'coarser', /调粗/], ['coffee', 'tamp', /铺平|压粉|压平/], ['coffee', 'dose', /粉量|取下粉/], ['coffee', 'beans', /豆子|豆仓里/, /fast|taste/], ['coffee', 'holes', /对着光|小孔/], ['coffee', 'basket', /粉碗(有没有|边缘|对比|和粉量|：|不能|用对)|换一个粉碗/, /gasketleak|lock|channel|lowp/],
    ['coffee', 'burr', /刀盘/], ['coffee', 'stone', /硬物|卡住/, /grind|nogr|stops/], ['coffee', 'hopper', /豆仓|磨豆|研磨/],
    ['coffee', 'pressure', /\bbar\b|压力表|指针/], ['coffee', 'cycle', /秒[^。]*重复|重复 ?\d|至少 ?\d+ ?次|再做 ?\d|反复开关|再关。重复|用同样方法|再只用清水|重复到/, /clean/], ['coffee', 'blind', /盲碗|清洁垫|清洁片|清洁粉|清洁剂/, /clean/],
    ['coffee', 'even', /水流(是否)?均匀/], ['coffee', 'hold', /按住|键 ?\d+ ?秒|同时按/], ['coffee', 'container', /容器/], ['coffee', 'descale', /除垢剂|除垢粉/], ['coffee', 'tray', /倒空接水盘/], ['coffee', 'rinse', /清水|冲洗|洗净水箱|换水/, /descale/], ['coffee', 'wait', /放凉|等 ?(约)? ?\d+|等[^，。]*(分钟|秒)|降温|停 ?\d+ ?分钟/, null, 1],
    ['coffee', 'switch', /机器待机时屏幕/], ['coffee', 'frother', /奶泡器上的小旋钮/], ['coffee', 'tankwipe', /冲净并擦干/],
    ['coffee', 'note', /^[A-Z][A-Za-z !]+：|^E1|错误|记下|字母|^(FIL|CLn|ECo|t1|STE)/], ['coffee', 'lamps', /灯/], ['coffee', 'screen', /屏幕|菜单|设置|图标|选“/],
    ['coffee', 'pump', /轻微嗡嗡|水泵几次|敲击声/], ['coffee', 'tankwipe', /擦净水箱/], ['coffee', 'tankleak', /取下水箱，单独/], ['coffee', 'seat', /用力装|装回|装到位|装紧|重新装好|锁到位|压到底/, /noflow|sensor|nopower|airlock|buttons|refill/], ['coffee', 'tank', /水箱/],
    ['coffee', 'dryoff', /擦干台面|擦干面板|擦干屏幕/], ['coffee', 'leak', /底部|机器闲着|接水盘外|水量突然/], ['coffee', 'purge', /对着接水盘|放一下蒸汽|排一次蒸汽|\d 秒蒸汽/], ['coffee', 'knoboff', /完全关紧|完全关闭|关掉蒸汽|关上(它|旋钮)|关紧/], ['coffee', 'knob', /打开蒸汽|蒸汽旋钮|热水出口|拨杆转/], ['coffee', 'warm', /预热|先打奶/], ['coffee', 'flush', /空放|放水|放一些水|放热水|出水/],
    ['coffee', 'descale', /除垢|水垢/], ['coffee', 'brush', /清洁(分水网|冲煮头)|清洗|冲净|刷/], ['coffee', 'valve', /电磁阀|泄压|三通阀|阀/], ['coffee', 'normal', /正常/], ['coffee', 'lock', /锁紧|手柄/], ['coffee', 'steamlow', /蒸汽/], ['coffee', 'call', /联系|送修|客服|维修/], ['coffee', 'hold', /按/], ['coffee', 'book', /手册/]
  ];
  D.groupbrush = () => r(40, 6, 96, 18, 5) + r(58, 24, 60, 12, 3, 'mid') + p('M66 36v3M76 36v3M86 36v3M96 36v3M106 36v3', 'cof') + g(88, 42, r(-14, 0, 28, 12, 3, 'act') + p('M-9 0v-5M-3 0v-5M3 0v-5M9 0v-5') + p('M0 12V50', 'thick'), 1, -18) + p('M52 58q34 16 72 0M116 55l9 2-5 8', 'go') + drop(166, 44, 1.200) + drop(188, 60, 1);
  D.dimlights = () => r(16, 28, 36, 44, 16) + c(34, 50, 10, 'lit') + p('M58 40L92 32M58 50H94M58 60L92 68', 'litl') + yes(34, 90) + r(118, 28, 36, 44, 16) + c(136, 50, 10, 'mid') + p('M160 44l8-2M160 50h8M160 56l8 2', 'th') + bad(136, 90) + p('M174 50h10', 'go') + r(188, 38, 42, 28) + r(193, 32, 8, 6, 1, 'red') + r(217, 32, 8, 6, 1, 'dark') + r(192, 57, 7, 6, 1, 'red');
  D.normal2 = () => c(76, 50, 32, 'mid') + c(76, 50, 10) + drop(124, 30, 1) + drop(140, 48, 1) + drop(122, 62, 1) + c(190, 50, 22, 'ok') + p('M179 50l8 9 14-18', 'w3');
  D.groupwipe = () => group(82, 14) + cloth(116, 52) + p('M112 48q26-14 54 0', 'go') + drop(196, 60, 1);
  D.beanbag = () => p('M60 18h60l6 12v64H54V30z', 'mid') + r(66, 44, 48, 26, 3) + t(90, 62, 'ROAST', 12) + arrow(134, 56, 160, 56) + clock(196, 48, '5–20', 24);
  D.beanjar = () => r(48, 26, 60, 66, 8, 'glass') + r(44, 16, 68, 12, 4, 'dark') + [[62, 78], [76, 82], [92, 78], [70, 66], [86, 66]].map(a => c(a[0], a[1], 6, 'cof')).join('') + clock(180, 48, '', 26);
  D.nofreeze = () => r(36, 22, 58, 70, 7) + r(44, 30, 42, 14, 3, 'dark') + p('M170 24v48M149 36l42 24M191 36l-42 24', 'flow') + c(170, 48, 33, 'ban') + p('M147 25L193 71', 'banl');
  D.soapwash = () => bowl(88, 54, 100) + wave(46, 62, 84, 6, 'water') + r(62, 64, 52, 7, 3, 'mid') + c(72, 40, 4, 'glass') + c(92, 32, 6, 'glass') + c(108, 42, 3, 'glass') + cloth(168, 50);
  D.nodescale = () => bottle(54, 30) + tankBox(130, 20, 26) + ban(94, 52, 36);
  D.steamlow = () => p('M92 8V24Q92 40 78 58L70 72', 'thick') + p('M60 96q-3-5 0-10', 'th') + gauge(166, 48, 26, -60);
  D.nospill = () => bottle(40, 26, 'water') + arrow(70, 34, 104, 48) + r(118, 58, 74, 32, 5, 'mid') + steam(140, 50) + ban(154, 58, 40);
  D.chargelook = () => r(36, 26, 60, 58, 12, 'dark') + c(56, 48, 6) + c(76, 48, 6) + c(66, 66, 6) + p('M72 60l8-5 5 6', 'red') + c(70, 56, 21, 'ringo') + p('M86 71L104 92', 'thick') + r(150, 34, 34, 40, 9) + p('M184 54h26', 'thick') + ban(172, 54, 34);
  D.supply = (s, m) => (far(m) ? pole(166, 52) + c(156, 56, 6, 'dark') : '') + r(40, 26, 84, 58, 8, 'dark') + t(82, 64, '12V', 26, 'inv') + r(54, 18, 12, 8, 2, 'red') + r(98, 18, 12, 8, 2, 'dark') + p('M60 18C60 2 170 2 176 40', 'redl') + p('M104 18C108 8 150 10 156 48', 'cable') + (far(m) ? '' : yes(206, 54));
  D.towport = () => r(20, 24, 120, 50, 12) + r(30, 34, 16, 12, 2, 'red') + r(114, 34, 16, 12, 2, 'red') + r(66, 58, 30, 24, 3, 'dark') + c(108, 66, 7, 'mid') + p('M112 68C130 92 150 62 178 60', 'redl') + p('M112 72C130 102 154 78 178 76', 'cable') + arrow(186, 40, 218, 40);
  D.leads = () => r(160, 30, 56, 50, 6) + t(188, 61, '12V', 17) + p('M20 40H70', 'redl') + p('M98 40H160', 'redl') + p('M20 72H70', 'cable') + p('M98 72H160', 'cable') + r(68, 33, 32, 14, 4, 'red') + r(68, 65, 32, 14, 4, 'dark') + num(84, 18, 1) + num(84, 96, 2) + t(130, 32, '+', 18) + t(130, 64, '−', 18);
  D.replug = () => wall(160, 28) + plug(74, 42) + arrow(146, 34, 116, 34) + arrow(116, 78, 146, 78) + num(132, 20, 1) + num(132, 94, 2);
  D.oilscreen = () => r(36, 16, 128, 68, 8, 'dark') + r(45, 24, 110, 52, 3, 'glass') + p('M62 34v32', 'thick') + r(56, 46, 12, 20, 2, 'oil') + p('M80 34h12M80 66h12', 'th') + t(118, 40, 'MAX', 11) + t(118, 70, 'MIN', 11) + drop(196, 50, 2, 'oil');
  D.twokeys = () => key(52, 26) + bad(69, 98) + arrow(104, 54, 134, 54) + key(154, 26) + yes(171, 98);
  D.armdown = () => p('M20 96Q120 76 220 96', 'thick') + p('M80 86L96 20', 'th') + p('M80 86L156 80', 'thick') + arrow(112, 26, 146, 66) + yes(196, 60);
  const flame = (x, y, z = 1) => g(x, y, p('M0 26C-16 26-17 8-7 0Q-6 8-1 9Q-6-6 7-16Q5-4 13 4C21 14 14 26 0 26z', 'red') + p('M1 26q-8-3-4-11 2 3 4 3 0-5 3-8 7 9 3 14-2 2-6 2z', 'lit'), z);
  D.burnplug = () => p('M20 78H96', 'cable') + p('M30 64q-5-7 0-12t0-11M48 64q-5-7 0-12t0-11M66 64q-5-7 0-12t0-11', 'redl') + r(96, 64, 38, 28, 6, 'dark') + p('M134 72h14M134 84h14') + flame(114, 36, 1.15) + p('M196 22L178 52H192L184 84L212 44H197L204 22z', 'lit');
  D.plugfine = s => (/插/.test(s) && !/吗？/.test(s) ? arrow(100, 82, 140, 82) : '') + wall(150, 28) + plug(82, 43) + yes(214, 40);
  D.testlamp = () => wall(36, 28) + p('M76 52C100 52 98 86 128 86H168', 'cable') + r(146, 80, 50, 8, 3, 'dark') + p('M171 80V46', 'thick') + p('M152 46L162 20H180L190 46z', 'lit') + p('M144 30l-8-4M198 30l8-4M171 12V5', 'litl');
  D.heatup = s => c(78, 50, 26) + p('M78 34v16l11 7') + t(78, 95, amount(s), 13) + p('M144 24q0-7 7-7t7 7v38a13 13 0 1 1-14 0z') + c(151, 72, 9, 'red') + r(148, 34, 6, 36, 3, 'red') + arrow(180, 76, 180, 30);
  D.hotrun = () => group(74, 12) + p('M70 38v18M78 38v18', 'cool') + cup(74, 62) + steam(114, 54) + steam(128, 54) + ban(184, 50, 30) + p('M176 66V44q0-5 4-5t4 5v10l10 3q4 2 3 7l-2 8h-14z', 'b');
  D.badsocket = () => wall(100, 26) + ban(120, 50, 40) + p('M22 50h40', 'thick') + r(58, 41, 20, 18, 4, 'dark') + man(200, 34) + wrench(222, 46, 20, .5);
  D.nocold = () => p('M42 88Q48 30 106 26T170 88z', 'glass') + p('M70 86V50M100 86V44M130 86V50M62 58l8-9 8 9M92 52l8-9 8 9M122 58l8-9 8 9', 'flow') + ban(104, 58, 44) + p('M204 28v48M184 40l40 24M224 40l-40 24', 'flow');
  D.attach = () => porta(66, 34) + r(50, 78, 32, 14, 4, 'act') + p('M62 92v8M70 92v8') + arrow(100, 88, 100, 60) + yes(180, 54);
  D.stalk = s => { const two = /往上拨两次/.test(s); return (/往上/.test(s) ? arrow(208, 56, 208, 16) + (two ? t(222, 80, '× 2', 14, 'v') : '') : /压到最低|往下/.test(s) ? arrow(208, 16, 208, 56) : '') + c(62, 54, 34) + c(62, 54, 9, 'dark') + p('M96 50L166 34', 'thick') + r(160, 24, 26, 14, 4, 'dark') + t(150, 78, /MIST/.test(s) ? 'MIST' : amount(s.replace(/^约 \d+ 秒内，/, '')), 16, 'v'); };
  D.brakeoff = (s, m) => m && m.park ? m.park === 'auto' ? D.lamprelease() : D[m.park]() : r(24, 28, 62, 50, 8, 'dark') + c(55, 53, 16) + t(55, 60, 'P', 19) + yes(55, 94) + t(102, 60, '/', 26) + p('M122 86h76') + p('M132 84L196 70', 'thick') + p('M132 84L172 34', 'th') + arrow(196, 28, 208, 58);
  D.nolock = () => group(92, 14) + porta(92, 42) + p('M58 60l-12 10M62 72l-6 14M128 72l6 14', 'warnl') + steam(146, 40) + ban(92, 54, 44);
  // What the machine is switched on with: a key, the big dial or a rocker. The text says which one this model has.
  D.switch = (s, m) => {
    if (/水泵/.test(s) && m?.e61) return D.paddle().replace(/ data-way=""/, '');
    const keys = ['buttons', 'lcd', 'touch', 'pid'].includes(m?.ctl);
    return machine(40, 12) + (/旋钮|开到 ON/.test(s) ? c(176, 54, 32) + r(171, 24, 10, 30, 3, 'dark') + turn(176, 54, 44) + t(132, 24, 'ON', 14, 'v') : /水泵/.test(s) && keys || !/总开关|侧面/.test(s) && (/键/.test(s) || keys) ? r(142, 34, 62, 40, 8, 'dark') + c(173, 54, 12, 'act') + arrow(173, 8, 173, 38) : r(150, 24, 44, 62, 8, 'dark') + r(157, 31, 30, 24, 4, 'act') + p('M172 37v12', 'w') + c(172, 70, 6, 'ring') + arrow(222, 43, 198, 43));
  };
  D.paddle = () => group(80, 10) + p('M108 18h24', 'thick') + p('M132 18L172 4', 'th') + p('M132 18L170 46', 'thick') + c(174, 49, 7, 'dark') + arrow(192, 8, 192, 50) + p('M70 40v30', 'flow') + drop(70, 86, .8);
  D.drainvalve = () => c(66, 48, 28, 'mid') + p('M52 48h28', 'dark') + turn(66, 48, 38, -1) + p('M112 48h40', 'thick') + p('M152 48v14', 'thick') + drop(152, 78, 1.100) + p('M118 98h80v-10M118 98v-10', 'l') + steam(176, 60);
  D.posts = () => batt(80, 46) + t(38, 26, '+', 22, 'v') + arrow(50, 22, 84, 36) + arrow(172, 22, 130, 36) + t(186, 28, '−', 22, 'v') + t(108, 104, '12V', 13);
  D.wiperdown = () => p('M20 96Q120 76 220 96', 'thick') + p('M70 86L36 34M170 86L136 34', 'th') + p('M70 86L130 80M170 86L206 90', 'thick') + arrow(56, 28, 96, 70) + arrow(156, 28, 192, 74) + num(40, 20, 1) + num(140, 20, 2);
  D.reset = () => filter(24, 34) + yes(55, 90) + r(120, 26, 92, 56, 6, 'dark') + r(127, 33, 78, 42, 3, 'glass') + turn(166, 54, 13);
  D.hoodcool = s => hood(100, 58, 1) + clock(196, 40, amount(s));
  // Dash lights, fluids under the car, coffee that is not hot, and the sound of a pump
  const brakesign = (x, y, k, inner) => c(x, y, 17, k) + p(`M${x - 23} ${y - 15}q-10 15 0 30M${x + 23} ${y - 15}q10 15 0 30`, k) + inner, under = (k, extra = '') => car(54, 14, 1.450) + ground(70) + p('M66 88q20-10 58-5t44 6-40 8-62-9z', k) + drop(100, 76, .8, k) + extra;
  const redsign = (x, y) => brakesign(x, y, 'redl', p(`M${x} ${y - 9}v11M${x} ${y + 8}v1`, 'redl')), absign = (x, y) => brakesign(x, y, 'litl', t(x, y + 5, 'ABS', 13));
  const shotcup = (x, y) => r(x - 18, y - 46, 36, 10, 4, 'dark') + p(`M${x - 5} ${y - 36}v32M${x + 5} ${y - 36}v32`, 'flow') + cup(x, y);
  D.brakered = () => dash(redsign(120, 60)); D.absonly = () => dash(absign(120, 60)); D.brakeamber = () => dash(brakesign(78, 60, 'litl', p('M78 51v11M78 68v1', 'litl')) + brakesign(162, 60, 'litl', t(162, 65, 'P', 15))); D.brakeboth = () => dash(redsign(78, 60) + absign(162, 60));
  D.oillow = () => dash(p('M84 46L96 54H126L154 39L132 70H98V52M112 52V42M105 42H121', 'litl') + p('M92 82q8-7 16 0t16 0 16 0', 'litl'));
  D.pwater = () => under('water'); D.pcool = () => under('cool'); D.poil = () => under('oil');
  D.wheeldrip = () => c(84, 46, 34, 'dark') + c(84, 46, 18) + c(84, 46, 3, 'dark') + ground(82) + p('M70 94q14-8 34-4t24 5-28 5-30-6z', 'lit') + drop(112, 78, .9, 'lit') + bad(170, 46);
  D.shotcool = () => shotcup(90, 74) + r(158, 24, 14, 50, 7) + c(165, 80, 12, 'water') + r(162, 60, 6, 18, 2, 'water') + arrow(194, 30, 194, 66, 'warnl');
  D.milkcool = () => shotcup(56, 74) + p('M96 66h22M107 55v22', 'thick') + bowl(166, 46, 56) + steam(160, 40) + p('M194 50h12q8 2 6 10t-12 6');
  D.warmcup = () => p('M70 40h40l-4 30h-32z') + p('M109 46q14 0 10 10t-13 6') + wave(75, 52, 30, 17) + steam(84, 32) + arrow(140, 56, 164, 56) + clock(196, 54, '', 22);
  D.humrun = () => shotcup(58, 74) + p('M108 40q10 14 0 28M122 32q16 22 0 44M136 24q22 30 0 60', 'go');
  D.humbrief = () => clock(70, 52, '', 28) + p('M126 44q8 10 0 20', 'go') + p('M144 54h64', 'th') + yes(200, 30);
  D.humharsh = () => machine(34, 16) + p('M124 28l12 8-12 8 12 8-12 8 12 8M148 22l14 10-14 10 14 10-14 10 14 10', 'warnl') + bad(200, 50);
  // Milk: tip just under the surface, then deeper and spinning, the heat to stop at, and breaking the big bubbles
  const pitcher = (x, y) => p(`M${x} ${y}h58l6 56h-70z`) + p(`M${x + 58} ${y + 8}q20 2 6 30`) + wave(x - 1, y + 18, 60, 37, 'milk'), tip = (x, y) => p(`M${x + 34} 6L${x + 6} 26V${y}`, 'thick') + c(x + 6, y, 4, 'dark');
  D.milktip = () => pitcher(60, 40) + tip(96, 60) + p('M134 52h40', 'th') + arrow(190, 52, 178, 52) + yes(206, 52); D.milkspin = () => pitcher(60, 40) + tip(96, 76) + turn(196, 56, 20);
  D.milkhot = () => pitcher(50, 40) + steam(70, 34) + t(178, 56, '60–68 ℃', 16, 'v') + t(178, 76, '140–155 °F', 13); D.milktap = () => pitcher(60, 34) + p('M40 98H170', 'thick') + arrow(188, 50, 188, 90) + arrow(204, 50, 204, 90);
  D.tankfilter = () => tankBox(46, 20, 26) + r(64, 56, 22, 30, 4, 'mid') + arrow(120, 56, 148, 56) + r(162, 36, 28, 40, 5, 'act') + yes(206, 32);
  // Drawings for lines that used to borrow one that said something else
  D.weather = () => p('M44 70q-22-2-18-20 4-14 20-12 6-20 28-16 18 4 18 22 18 2 16 16-2 10-14 10z', 'mid') + p('M46 78l-5 14M64 78l-5 14M82 78l-5 14', 'flow') + p('M132 34v44M113 45l38 22M151 45l-38 22', 'flow') + c(196, 56, 14, 'lit') + p('M196 34v-8M196 78v8M174 56h-8M218 56h8M180 40l-6-6M212 40l6-6M180 72l-6 6M212 72l6 6', 'litl');
  D.beltnoise = () => p('M52 30L150 40Q166 44 164 58 160 72 144 72L58 88Q28 88 28 58 30 32 52 30z', 'thick') + c(58, 59, 21, 'mid') + c(144, 56, 11, 'mid') + c(58, 59, 4, 'dark') + c(144, 56, 3, 'dark') + p('M182 40q10 16 0 32M196 32q16 24 0 48', 'warnl');
  D.throttle = () => r(30, 26, 84, 56, 6, 'mid') + c(72, 54, 23) + p('M54 66L90 42', 'thick') + p('M56 44q4 6 0 12M86 58q-4 6 0 12', 'oill') + gauge(176, 50, 30, -50) + t(176, 98, 'RPM', 12, 'v');
  D.keywarn = () => dash(c(92, 62, 9, 'ringo') + p('M101 62H128M118 62v8M126 62v6', 'litl') + r(146, 58, 22, 18, 3, 'lit') + p('M150 58v-6q0-7 7-7t7 7v6', 'litl'));
  D.keycyl = () => c(66, 54, 32, 'mid') + c(66, 54, 19) + r(63, 42, 6, 24, 2, 'dark') + turn(66, 54, 42) + r(130, 48, 42, 11, 3, 'mid') + p('M136 59v5M146 59v7M156 59v4', 'l') + r(172, 34, 30, 40, 9, 'dark') + arrow(134, 88, 170, 88);
  D.gloves = () => ban(74, 52, 34) + p('M74 74c-16 0-17-18-7-26q1 8 6 9-5-15 8-25-2 12 6 20c8 10 1 22-13 22z', 'red') + c(150, 44, 16, 'glass') + c(190, 44, 16, 'glass') + p('M166 42q4-4 8 0M134 42l-10-6M206 42l10-6') + p('M150 98V82q0-6 6-6h22q8 0 8 8v14z', 'act');
  D.battwipe = () => r(48, 44, 100, 46, 5) + r(62, 36, 16, 8, 2, 'red') + r(118, 36, 16, 8, 2, 'dark') + cloth(80, 16) + p('M72 14q26-14 54 0', 'go') + bad(186, 34) + drop(186, 62, 1.200);
  D.newrear = () => r(98, 14, 44, 82, 14) + p('M108 34h24l-3 12h-18z', 'glass') + [[80, 28, 'mid'], [160, 28, 'mid'], [80, 84, 'act'], [160, 84, 'act']].map(q => r(q[0] - 7, q[1] - 13, 14, 26, 4, q[2])).join('') + arrow(36, 84, 66, 84) + arrow(204, 84, 174, 84) + yes(120, 84);
  D.ventclear = () => p('M34 16q-8 0-6 10l10 50h22l-8-52q-2-8-10-8z', 'mid') + r(38, 76, 76, 18, 6, 'mid') + p('M70 82v7M80 82v7M90 82v7M100 82v7', 'thick') + arrow(142, 86, 120, 86) + r(166, 36, 42, 34, 5, 'dark') + p('M178 36v-8h18v8', 'thick') + ban(187, 52, 30);
  D.capless = () => c(82, 54, 36, 'mid') + c(82, 54, 22, 'dark') + p('M82 32a22 22 0 0 1 0 44z', 'act') + p('M82 32v44', 'w') + p('M150 24h52v60h-52z') + arrow(222, 54, 176, 54) + yes(150, 92);
  D.rotorstone = () => c(84, 54, 40, 'mid') + c(84, 54, 11) + p('M84 6a48 48 0 0 1 0 96', 'thick') + p('M122 42l9-5 8 7-3 9-11 1z', 'red') + arrow(168, 48, 144, 48) + p('M188 34l10 6M190 54h12M188 74l10-6', 'warnl');
  D.milkjar = () => r(70, 20, 44, 12, 3, 'dark') + r(64, 32, 56, 64, 8, 'glass') + p('M67 64q12-6 25 0t25 0v28h-50z', 'milk') + arrow(142, 70, 142, 34) + arrow(162, 40, 162, 76) + t(200, 62, '½', 30, 'v');
  D.kettle = () => p('M58 34h52l12 60H46z', 'mid') + p('M112 48l24-12-14 34', 'mid') + p('M52 44Q22 44 40 82', 'thick') + r(74, 26, 20, 8, 3, 'dark') + steam(140, 14) + arrow(146, 46, 164, 58) + cup(184, 62);
  D.packparts = () => tankBox(14, 8, 24) + p('M14 88h52l-6 14h-40z', 'dark') + arrow(72, 52, 100, 52) + r(114, 20, 50, 34, 4, 'mid') + r(174, 20, 50, 34, 4, 'mid') + r(114, 62, 110, 34, 4, 'mid') + p('M139 20v10M199 20v10M169 62v10', 'th');
  D.burst = () => group(92, 12) + porta(92, 38) + p('M62 60l-22 14M66 72l-12 22M122 72l10 22', 'flow') + drop(34, 82, .9) + drop(140, 98, .7) + steam(158, 34) + bad(196, 60);
  D.frother = () => p('M96 6V34', 'thick') + r(82, 34, 28, 40, 6, 'dark') + r(76, 42, 40, 12, 4, 'act') + turn(96, 48, 33) + steam(96, 82) + t(182, 52, 'CAPPUC-', 14, 'v') + t(182, 70, 'CINO', 14, 'v');

  const first = s => s.split('。')[0];
  function pick(s, id, cat) { for (const [k, name, re, ids, head] of R) if (k === cat && (!ids || ids.test(id)) && re.test(head ? first(s) : s)) return name; return ''; }
  // A drawing that is missing or fails is left out. The words carry the step without it, and the page goes on.
  // s is the Chinese text of the step, m the record of the model: some drawings change with them.
  const draw = (name, s, m) => { try { return D[name] ? `<svg viewBox="0 0 240 110" aria-hidden="true">${D[name](s || '', m)}</svg>` : ''; } catch (x) { return ''; } };
  // The shapes, for the drawings in looks.js.
  const H = { p, c, r, t, g, way, arrow, turn, yes, bad, clock, drop, steam, wave, wheel, car, cup, tankBox, cloth, lamp, plug, wall, gauge, bottle, filter };
  const api = { D, R, H, pick, draw };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasPics = api;
})(typeof self !== 'undefined' ? self : this);
