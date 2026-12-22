// Marks a copy of the site with its version before it is published: node tools/stamp.js <folder> <version>
// Script and style addresses get ?v=<version>, so a browser never mixes files of two versions, and the page can say which one it is.
const fs = require('fs'), path = require('path'), [, , dir, version] = process.argv;
if (!dir || !/^[\w.-]{4,60}$/.test(version || '')) { console.error('usage: node tools/stamp.js <folder> <version>'); process.exit(1); }
const file = path.join(dir, 'index.html'); let n = 0, page = fs.readFileSync(file, 'utf8').replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=")([^":?#]+\.(?:js|css))"/g, (_, a, b) => { n++; return `${a}${b}?v=${version}"`; });
// Versions from before 2026-12-22 have no version tag yet; they get one here, so that going back to them works too.
page = /<meta name="version"/.test(page) ? page.replace(/(<meta name="version" content=")[^"]*/, '$1' + version) : page.replace(/<meta charset[^>]*>/i, m => `${m}\n<meta name="version" content="${version}">`);
if (!n || !page.includes(`content="${version}"`)) { console.error('nothing to mark in ' + file); process.exit(1); }
fs.writeFileSync(file, page); console.log(`${n} files marked ${version}`);
