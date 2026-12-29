// What kind of source a link is, worked out from who wrote it and whose site it is on, so that a reader can tell a maker's page for this very model
// from general advice. own = the maker, about this model; maker = the maker, general or about another model; copy = a maker's manual kept on somebody
// else's site; public = a government body; third = anybody else. Repair records and answers from the web carry their own labels where they are shown.
(function (root) {
  const N = typeof module !== 'undefined' ? require('./named.js') : root.AtlasNamed;
  const MAKER = /^(Toyota|Lexus|Honda|Acura|Ford|Lincoln|Chevrolet|GMC|Cadillac|Buick|Ram|Jeep|Dodge|Chrysler|Tesla|Nissan|Infiniti|Mazda|Subaru|Mitsubishi|Hyundai|Kia|Genesis|Mercedes-Benz|BMW|MINI|Volkswagen|Audi|Porsche|Volvo|Land Rover|Rivian|Breville|De'Longhi|Gaggia|Rancilio|Lelit|Profitec|Rocket|La Marzocco|KitchenAid|Philips|Jura|JURA|Keurig|Nespresso|Bambu Lab|Elegoo|Creality|Lectric|Aventon|Rad Power Bikes|iRobot|Bosch|GE Appliances|Roborock|Shark|eufy|Whirlpool|Maytag|Amana|LG|Samsung|Speed Queen|Electrolux|Frigidaire|Kenmore|Hisense|Miele|Sub-Zero|Fisher & Paykel|Haier|Thermador)\b/;
  // Sites that keep manuals written by someone else, and shops whose own words start with a maker's name.
  const COPY = /(manualslib|carmanualsonline|autouserguide|manualmachine|mycarusermanual|manualsfile|blownfuse|lrdefender|temoy|avxperten|bomba)\.|manual\.dot\.report/, SHOP = /dealer|retailer\)|third party\)|comparison/i;
  const KIND = {
    own: ['本型号官方资料', "This model's maker"], maker: ['厂家通用，或别的型号', 'Maker, general or another model'], copy: ['厂家手册，放在第三方网站', "Maker's manual on a third-party site"],
    public: ['政府机构', 'Government'], third: ['第三方', 'Third party']
  };
  const plain = s => ' ' + String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const names = (title, m) => plain(title).includes(plain(m.brand)) && [m.code, m.name].some(x => x && plain(title).includes(plain(x)));
  function kind(source, key, m) {
    const [title, url] = source, host = new URL(url).hostname;
    if (COPY.test(host) || /\bcopy\b|hosted by/i.test(title)) return 'copy';
    if (/\.gov$/.test(host) && !MAKER.test(title)) return 'public';
    if (!MAKER.test(title) || SHOP.test(title)) return 'third';
    // Printers and bikes carry a pattern for the pages about them, because one help page often covers a whole series. A page by another maker is a stranger's page here.
    if (m && m.site && m.site.test) return (m.specs || []).includes(key) || m.site.test(title + ' ' + url) ? 'own' : title.startsWith(m.brand) ? 'maker' : 'third';
    return m && (m.man === key || (m.specs || []).includes(key) || (N.find(title)[0] || {}).id === m.id || names(title, m) || m.site && url.includes(m.site)) ? 'own' : 'maker';
  }
  // The keys sorted into kinds, nearest to this model first.
  const sorted = (keys, S, m) => Object.keys(KIND).map(k => [k, keys.filter(x => kind(S[x], x, m) === k)]).filter(g => g[1].length);
  const API = { KIND, kind, sorted };
  if (typeof module !== 'undefined') module.exports = API; else root.AtlasOrigins = API;
})(typeof window !== 'undefined' ? window : globalThis);
