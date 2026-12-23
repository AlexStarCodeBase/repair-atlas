// What must not be shown for now. Loaded before every list of answers, so that nothing built from a source or figure named here reaches the page.
// WITHDRAWN: keys of sources (see S in the lists) that were taken back or replaced. Their guided checks, reasons, figures and answers go with them.
// HELD: figures on which sources disagree or that proved wrong, as 'model/figure': 'why, and which sources'. The page then says "not in the sources".
// node tools/source.js --hit <source or model/figure> lists what an entry here takes off the page before it is added.
(function (root) {
  const WITHDRAWN = new Set([]), HELD = {};
  const api = { WITHDRAWN, HELD,
    // A figure of one model may be shown if neither it nor its source is named above.
    shows: (model, figure, src) => !((model + '/' + figure) in HELD) && ![].concat(src).some(s => WITHDRAWN.has(s)),
    // An answer written for one model goes when any of its sources does: nobody can tell which step rested on it. A general one stays while another source backs it.
    keeps: (e, own) => own ? !e.src.some(s => WITHDRAWN.has(s)) : e.src.some(s => !WITHDRAWN.has(s)),
    left: src => src.filter(s => !WITHDRAWN.has(s)) };
  if (typeof module !== 'undefined') module.exports = api; else root.AtlasHeld = api;
})(typeof self !== 'undefined' ? self : this);
