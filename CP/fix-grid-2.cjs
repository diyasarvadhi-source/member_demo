const fs = require('fs');
let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');
code = code.replace(/gridTemplateColumns:\s*["']repeat\(auto-fill,\s*minmax\([^)]+\)\)["']/g, 'gridTemplateColumns: "repeat(3, 1fr)"');
fs.writeFileSync('community-networking-platform.jsx', code);
console.log('Final grid replaced!');
