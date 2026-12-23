// Steps whose hand or eye goes to something that is not part of the machine: a grinder of one's own, the cup, the wall socket. The drawing must not
// point at a machine part for these. It keeps the mark on the place where the problem was seen, and the card names the thing instead.
(function (root) {
  const THING = {
    opener: ['车库里的开门机', 'the opener in the garage'], remote: ['原来的遥控器', 'the original remote'],
    mill: ['你的磨豆机', 'your grinder'], beans: ['咖啡豆', 'the coffee beans'], cup: ['杯子', 'the cup'], milk: ['牛奶', 'the milk'], socket: ['墙上的插座', 'the wall outlet'], breaker: ['配电箱里的断路器', 'the breaker in the home panel'], plug: ['插座、充电线或充电桩', 'the outlet, cable, or charger']
  };
  // By the step's own drawing. A machine with a built-in grinder has its own part for it, and then the drawing does point there.
  const BY = { finer: 'mill', coarser: 'mill', beans: 'beans', warmcup: 'cup', autocup: 'cup', automilk: 'milk', testlamp: 'socket', replug: 'socket', strip: 'socket', breaker: 'breaker', garagelearn: 'opener' };
  function off(id, key, n) {
    if (id === 'charging' && key === 'swap') return THING.plug;
    if (id === 'garage' && key === 'cell') return THING.remote;
    const t = BY[n.pic]; if (!t || n.kind === 'ask' && t !== 'socket' || n.part === 'grinder') return null; // a built-in grinder and its hopper are on the drawing
    return id === 'noflow' && key === 'coffee' ? null : THING[t]; // that step also changes the dose and the tamp, which is done at the portafilter
  }
  const API = { off, THING };
  if (typeof module !== 'undefined') module.exports = API; else root.AtlasAim = API;
})(typeof window !== 'undefined' ? window : globalThis);
