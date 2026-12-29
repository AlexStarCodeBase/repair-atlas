// A quote typed in Spanish: danger, negation, amounts and units first, then the same facts and the same questions as in English. Run: node tests/quote-es.test.js
const E = require('../app/quote-es.js'), Q = require('../app/quote.js'), M = require('../app/match.js'), R = require('../app/risk.js'), C = require('../app/cars-models.js'), API = { coffee: require('../app/models.js'), car: C, printer: require('../app/printer-models.js'), ebike: require('../app/ebike-models.js') };
const fs = require('fs'), path = require('path'), W = E.rules; let n = 0, bad = 0; const is = (a, b, m) => { n++; if (JSON.stringify(a) !== JSON.stringify(b)) { bad++; console.log('FAIL', m, 'got', JSON.stringify(a), 'want', JSON.stringify(b)); } };
const lines = f => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').filter(l => l && l[0] !== '#').map(l => [l[0], l.slice(2)]);

// Danger before any price. The order is the page's: the rules every section shares, the plain signs, then the question for whatever is not understood.
const old = q => !!R.check(q, 'car', API) || !!M.hurt(M.plain(q)); let asked = 0, plain = 0;
for (const [k, q] of lines('quote-es-check.txt')) {
  is(E.is(q), true, 'is Spanish: ' + q);
  if (k === 'S') is(!!E.danger(q), true, 'stops: ' + q); else if (k === 'D') is(!!E.danger(q) || E.doubt(q), true, 'no price beside it: ' + q);
  else { is([!!E.danger(q), old(q)], [false, false], 'no warning: ' + q); is(!!W.read(q), true, 'is a quote: ' + q); plain++; if (E.doubt(q)) asked++; }
}
is(asked <= 1, true, `ordinary quotes asked about danger first: ${asked} of ${plain}`);
const QUOTE = 'El taller cobra $950 por pastillas y discos delanteros. ';
for (const s of ['No hay ruido metálico', 'La luz de frenos no está encendida', 'No tiene fuga de líquido de frenos', 'El pedal no está blando', 'Sin humo ni olor a quemado', 'Los frenos funcionan bien', 'No tengo problemas para frenar']) is([!!E.danger(QUOTE + s), E.doubt(QUOTE + s)], [false, false], 'denied is no danger: ' + s);
for (const [s, kind] of [['El carro ya no frena', 'brake'], ['Me quedé sin frenos', 'brake'], ['El pedal se hunde', 'tow'], ['Metal con metal', 'tow'], ['La luz de frenos está encendida', 'tow'], ['Tira líquido de frenos', 'tow'], ['Sale humo de la rueda', null]]) is(E.danger(QUOTE + s), { kind }, 'which warning: ' + s);
for (const s of ['No es que no frene, es peor', 'No creo que los frenos funcionen bien', 'Los frenos funcionan bien a veces', 'Antes frenaba bien', 'Dudo que los frenos funcionen bien', 'zumba y se descontrola']) is(E.doubt(QUOTE + s), true, 'a denial that is none, or words nobody listed: ' + s);
is(!!E.danger('mi carro no frena'), true, 'also without a quote');

// The amounts, in every way they are written. Never a wrong currency: "pesos" alone does not say which.
const sums = q => Q.amounts(E.en(q)).map(a => (a.cur || '?') + a.n);
for (const [q, want] of [['$1.250,50 por pastillas', ['$1250.5']], ['1.250 dólares', ['$1250']], ['$1,250.50', ['$1250.5']], ['850,50 €', ['€850.5']], ['US$950', ['$950']], ['USD 950', ['$950']], ['950$', ['$950']], ['950 dlls', ['$950']], ['2 mil 500 dólares', ['$2500']], ['mil 200 dólares', ['$1200']], ['mil doscientos cincuenta dólares', ['$1250']], ['quinientos dólares', ['$500']], ['los dos mil dólares', []], ['8500 pesos', ['?8500']], ['$8,500 pesos', ['?8500']], ['$8,500 pesos mexicanos', ['MX$8500']], ['MXN 8500', ['MX$8500']],
  ['entre 800 y 900 dólares', ['$800', '$900']], ['me cobran 950', ['?950']], ['quedan 3,5 mm y cobra $400', ['$400']], ['CR-V 2015, 60 mil millas', []], ['modelo 2015, garantía de 2 años', []], ['cobran $300 de mano de obra y $650 de piezas', ['$300', '$650']]]) is(sums(q), want, 'amounts: ' + q);
for (const [q, y] of [['mi Honda CR-V 2015', 2015], ['CR-V modelo 2015', 2015], ['mi CR-V del 2015', 2015], ['un Honda CR-V del año 2015', 2015], ['mi CR-V, la compré en 2019, cobran $400 por pastillas', null], ['pastillas del 2019 para mi CR-V', null], ['el taller cobra 2015 dólares por los frenos', null]]) is(E.names.year(q), y, 'year: ' + q);
is([E.names.find('El taller cobra $950 por pastillas de mi CR-V híbrida').map(x => x.id), E.names.find('El taller cobra $950 y no sé cómo defenderme').length], [['crvh'], 0], 'the car');

// What the shop gave, and what it did not. A "no" goes with its own part of the sentence only.
const gave = q => { const r = W.read(QUOTE + q), t = r.told; return [t.thick, t.why === '' ? '' : t.why && !!t.why, t.items]; };
for (const [q, want] of [['Me dieron el grosor pero no explicaron por qué cambiar los discos', ['', false, null]], ['No me dieron ni el grosor ni el desglose', [false, null, false]], ['Me dio el grosor sin explicar por qué los discos', ['', false, null]], ['Quedan menos de 3 mm de pastilla', ['menos de 3 mm', null, null]], ['La izquierda tiene 2 mm y la derecha 4 mm de pastilla', ['izquierda 2 mm, derecha 4 mm', null, null]], ['Las pastillas delanteras miden 4 mm, las traseras 7 mm', ['4 mm', null, null]], ['Las pastillas nuevas miden 12 mm', [null, null, null]],
  ['No tienen 3 mm sino 5 mm las pastillas', ['5 mm', null, null]], ['Los discos están torcidos', [null, true, null]], ['Los discos no están torcidos', [null, false, null]], ['Dice que los discos miden 22 mm y el mínimo es 23 mm', [null, null, null]], ['¿Por qué hay que cambiar los discos?', [null, null, null]], ['Tienen razón, es caro', [null, null, null]], ['Mano de obra $300, piezas $650', [null, null, '']], ['Falta el desglose', [null, null, false]], ['Todavía no me dan la razón para cambiar los discos', [null, false, null]]]) is(gave(q), want, 'given: ' + q);
is(W.read(QUOTE + 'Dicen que los discos están rayados.').told.why, 'Dicen que los discos están rayados', 'the shop\'s words stay in Spanish');

// The same facts lead to the same card and the same words for the shop as in English.
const SAY = 'El taller me cobra $950 por pastillas y discos delanteros de mi Honda CR-V 2015.', r = W.read(SAY), d = W.start(r), car = { year: 2015, name: 'Honda CR-V' }, e = Q.read('The shop wants $950 for front pads and rotors on a 2015 Honda CR-V.');
is([r.front, r.parts, r.amounts, d.to], [e.front, e.parts, e.amounts, 'es'], 'read alike'); for (const l of ['en', 'es', 'zh']) is(W.message(l, r, { ...d, proof: 'no' }, car), Q.message(l, e, { ...Q.start(e), proof: 'no' }, car), 'the same message: ' + l);
for (const [more, want] of [['Me dieron el grosor pero no la razón de los discos', 'adds'], ['3 mm', 'adds'], ['ahora piden $800', 'ask'], ['otro taller pide $700', 'ask'], ['las traseras 3 mm', null], ['mi batería no carga', null], ['El taller B cobra $700 por pastillas y discos delanteros', 'own']]) is(W.relate(more, r, d, SAY), want, 'added later: ' + more);
is(W.quotes('El taller A cobra $740 por pastillas y discos delanteros. El taller B cobra $960 por lo mismo.'), ['El taller A cobra $740 por pastillas y discos delanteros.', 'El taller B cobra $960 por las pastillas y los discos delanteros.'], 'two shops, each whole and in Spanish');

// The battery and the AC: which job, the amount, what the reader sees, and what the shop gave.
const job = q => { const r = W.read(q), d = r && W.start(r); return r && [r.parts, r.front, d.n, r.sees, Object.keys(d.has).filter(k => d.has[k]).join()]; };
for (const [q, want] of [['El taller me cobra $450 por cambiar la batería de mi CR-V 2015. Arranca bien.', ['battery', true, '450', 'fine', '']], ['Me piden $320 por una batería nueva, el carro tarda en arrancar', ['battery', true, '320', 'slow', '']], ['La batería se descarga si el auto está parado dos días, me piden $300 por cambiarla', ['battery', true, '300', 'flat', '']], ['La luz de la batería está encendida y el taller quiere $420 por una batería nueva', ['battery', true, '420', 'light', '']], ['El taller probó la batería: 320 de 600 CCA. Cobra $280 por una Interstate Grupo 35 AGM', ['battery', true, '280', null, 'test,spec']], ['El concesionario pide $6,800 por la batería híbrida de mi Camry Hybrid 2012', ['battery', false, '6800', null, '']],
  ['El aire no enfría y el taller quiere $1,200 por el compresor', ['compressor', true, '1200', 'warm', '']], ['Enfría cuando manejo pero no cuando estoy parado. $950 por arreglar el aire acondicionado', ['ac', true, '950', 'stops', '']], ['El taller cobra $600 por reparar una fuga de refrigerante', ['leak', true, '600', null, '']], ['$350 por recargar el gas del aire', ['recharge', true, '350', null, '']], ['Presupuesto del aire: compresor $700, mano de obra $500, refrigerante $250, total $1,450', ['compressor', true, '1450', null, 'items']], ['El clutch del compresor no engancha, no encontraron fugas, presupuesto $1100', ['compressor', true, '1100', null, 'why,leak']], ['Pagué $300 por la batería el mes pasado', null], ['Me piden $900 por alternador y batería', ['alternator+battery', true, '900', null, '']]]) is(job(q), want, 'job: ' + q);
{ const w = W.read('Presupuesto del aire: compresor $700, mano de obra $500, total $1,200'); is(W.lines('es', w, W.start(w)).join(' ').includes('compresor $700, mano de obra $500'), true, 'the lines of the bill in Spanish'); }

// English and Chinese questions are read as before.
for (const [, q] of lines('quote-check.txt')) is(E.is(q), false, 'not Spanish: ' + q); for (const q of ['2015 Honda CR-V', 'Hyundai Santa Fe brakes', 'La Marzocco Linea Mini', 'mi cafetera no calienta', '$950', '']) is(E.is(q), false, 'not Spanish: ' + q);
for (const [, q] of lines('quote-check.txt').slice(0, 60)) is(W.read(q), Q.read(q), 'unchanged: ' + q);
// Every text is there, and none is left in English or half filled in.
const shape = v => typeof v === 'function' ? 'f' : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])])) : typeof v; is(shape(Q.T.es), shape(Q.T.en), 'same wording keys as in English');
is(['brake', 'tow', 'accel', 'steer', 'other'].every(k => E.T.alarm[k] && E.T.alarm[k][1].length > 2), true, 'every warning'); is(/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|mailto:|sms:/.test(fs.readFileSync(path.join(__dirname, '../app/quote-es.js'), 'utf8')), false, 'nothing is sent');
console.log(n + ' checks, ' + bad + ' failed'); process.exit(bad ? 1 : 0);
