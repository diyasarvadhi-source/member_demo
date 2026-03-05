const fs = require('fs');
let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');

const regex = /gridTemplateColumns:\s*"repeat\(auto-fill,\s*minmax\(180px,\s*1fr\)\)"/g;
const matches = code.match(regex);
console.log('Found instances:', matches ? matches.length : 0);

const updatedCode = code.replace(regex, 'gridTemplateColumns: "repeat(3, 1fr)"');

fs.writeFileSync('community-networking-platform.jsx', updatedCode);
console.log('Update complete.');
