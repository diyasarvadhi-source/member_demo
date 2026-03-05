const fs = require('fs');

let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');

// 1. imports
if (!code.includes('createContext')) {
    code = code.replace(/import { useState, useEffect, useRef } from 'react';|import { useState, useEffect, useRef } from "react";/g, 'import { useState, useEffect, useRef, createContext, useContext } from "react";');
}

// 2. Data context definition
const contextCode = `
const DataContext = createContext();
export const useData = () => useContext(DataContext);

export function DataProvider({ children }) {
  const [store, setStore] = useState(MOCK_DATA);
  const updateStore = (key, valOrFn) => {
    setStore(prev => ({ ...prev, [key]: typeof valOrFn === 'function' ? valOrFn(prev[key]) : valOrFn }));
  };
  return <DataContext.Provider value={{ store, updateStore }}>{children}</DataContext.Provider>;
}

export function useSharedState(key) {
  const { store, updateStore } = useData();
  return [store[key], (val) => updateStore(key, val)];
}
`;

if (!code.includes('DataProvider')) {
    code = code.replace('// ============================================================\n// MAIN APP', contextCode + '\n// ============================================================\n// MAIN APP');
}

// 3. Wrap App in DataProvider
if (!code.includes('<DataProvider>')) {
    // Find the return of App
    code = code.replace('return (\n    <div style={{ fontFamily:', 'return (\n    <DataProvider>\n      <div style={{ fontFamily:');
    code = code.replace(/<\/div>\n  \);\n}$/m, '</div>\n    </DataProvider>\n  );\n}');
}

// 4. Transform useState(MOCK_DATA.x) to useSharedState('x')
code = code.replace(/useState\(MOCK_DATA\.([a-zA-Z0-9_]+)\)/g, 'useSharedState("$1")');

// 5. MOCK_DATA.x to store.x, but store needs to be in scope. 
// A better way is: use \`const { store } = useData();\` inside any component that still references MOCK_DATA.
// Instead of automating that complex insertion, let's just create a global helper if MOCK_DATA is replaced?
// Wait, MOCK_DATA is STILL at the top of the file!
// If MOCK_DATA.regions is referenced, it will read the static data, NOT the updated state.
// To fix this without breaking scope:
// For every component (Capitalized function), if it contains MOCK_DATA.x, we inject \`const { store } = useData();\`
const components = ['SuperAdminDashboard', 'RegionManagement', 'ChapterManagement', 'GlobalReports', 'RegionAdminDashboard', 'ChapterAdminDashboard', 'MemberManagement', 'VisitorManagement', 'EventManagement', 'FinanceModule', 'ChapterReports', 'BrandingModule'];

for (let comp of components) {
    const regex = new RegExp(`(function ${comp}\\([^)]*\\) {\\s*)`);
    code = code.replace(regex, `$1  const { store } = useData();\n`);
}

// Replace MOCK_DATA with store inside components (but not the MOCK_DATA definition itself)
// Only replace MOCK_DATA if it is followed by a dot
code = code.replace(/(?<!const )MOCK_DATA\./g, 'store.');

fs.writeFileSync('community-networking-platform.jsx', code);
console.log('Done refactoring state');
