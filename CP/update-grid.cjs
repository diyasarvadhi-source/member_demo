const fs = require('fs');
let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');

// Replace all auto-fill grid grids to repeat(3, 1fr) for KPI cards to show exactly 3 cards per row
code = code.replace(/gridTemplateColumns: "repeat\\(auto-fill, minmax\\(180px, 1fr\\)\\)"/g, 'gridTemplateColumns: "repeat(3, 1fr)"');

fs.writeFileSync('community-networking-platform.jsx', code);
console.log('Grid replace done');
