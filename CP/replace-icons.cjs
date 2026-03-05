const fs = require('fs');

let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');

const replacements = [
    // Nav & Data icons (as props or text values)
    [/"🏛️"/g, '<Building2 size="1em" />'],
    [/"🗺️"/g, '<MapIcon size="1em" />'],
    [/"🏢"/g, '<Building size="1em" />'],
    [/"📊"/g, '<BarChart2 size="1em" />'],
    [/"👥"/g, '<Users size="1em" />'],
    [/"🪪"/g, '<IdCard size="1em" />'],
    [/"📅"/g, '<Calendar size="1em" />'],
    [/"💰"/g, '<Banknote size="1em" />'],
    [/"📋"/g, '<ClipboardList size="1em" />'],
    [/"🎨"/g, '<Palette size="1em" />'],

    // Props
    [/icon="🗺️"/g, 'icon={<MapIcon size="1em" />}'],
    [/icon="🏢"/g, 'icon={<Building size="1em" />}'],
    [/icon="👥"/g, 'icon={<Users size="1em" />}'],
    [/icon="🤝"/g, 'icon={<Handshake size="1em" />}'],
    [/icon="💼"/g, 'icon={<Briefcase size="1em" />}'],
    [/icon="🔄"/g, 'icon={<RefreshCw size="1em" />}'],
    [/icon="💰"/g, 'icon={<Banknote size="1em" />}'],
    [/icon="⚠️"/g, 'icon={<AlertTriangle size="1em" />}'],
    [/icon="✅"/g, 'icon={<CheckCircle size="1em" />}'],
    [/icon="⏳"/g, 'icon={<Hourglass size="1em" />}'],
    [/icon="❌"/g, 'icon={<XCircle size="1em" />}'],
    [/icon="🤜"/g, 'icon={<MessageCircle size="1em" />}'],
    [/icon="🪪"/g, 'icon={<IdCard size="1em" />}'],
    [/icon="💳"/g, 'icon={<CreditCard size="1em" />}'],
    [/icon="📅"/g, 'icon={<Calendar size="1em" />}'],
    [/icon="🏛️"/g, 'icon={<Building2 size="1em" />}'],

    // Inline buttons/texts
    [/"📱 Mobile OTP"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><Smartphone size="1em"/> Mobile OTP</span>'],
    [/"✉️ Email OTP"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><Mail size="1em"/> Email OTP</span>'],
    [/<span>🚪<\/span> Sign Out/g, '<span style={{display:"flex", alignItems:"center", gap:8}}><LogOut size="1em"/> Sign Out</span>'],
    [/"✓ Theme Saved!"/g, '<span style={{display:"flex", alignItems:"center", gap:4, justifyContent:"center"}}><Check size="1em"/> Theme Saved!</span>'],
    [/"✓ Approve"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><Check size="1em"/> Approve</span>'],
    [/>✓ Approve</g, '><Check size="1em" style={{marginRight: 4}}/> Approve<'],
    [/"✗ Reject"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><X size="1em"/> Reject</span>'],
    [/>✗ Reject</g, '><X size="1em" style={{marginRight: 4}}/> Reject<'],
    [/"✓"/g, '<Check size="1em" />'],
    [/>✓</g, '><Check size="1em" /><'],

    // Headers with Emojis
    [/"📈 Referral Trends"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><TrendingUp size="1.2em"/> Referral Trends</span>'],
    [/"🏆 Referral Leaderboard"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Trophy size="1.2em"/> Referral Leaderboard</span>'],
    [/"🗺️ Region Performance"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><MapIcon size="1.2em"/> Region Performance</span>'],
    [/"📂 " \+ expandedRegion\.name \+ " — Chapter Breakdown"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Folder size="1.2em"/> {expandedRegion.name} — Chapter Breakdown</span>'],
    [/"📈 Regional Referral Trends"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><TrendingUp size="1.2em"/> Regional Referral Trends</span>'],
    [/"🏟️ Chapter Attendance Comparison"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><MapPin size="1.2em"/> Chapter Attendance Comparison</span>'],
    [/"📂 Chapter Performance"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Folder size="1.2em"/> Chapter Performance</span>'],
    [/"🔔 Pending Actions"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Bell size="1.2em"/> Pending Actions</span>'],
    [/"🎨 Select Theme Color"/g, '<span style={{display:"flex", alignItems:\"center\", gap:6}}><Palette size="1.2em"/> Select Theme Color</span>'],
    [/"📱 Mobile App Preview"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Smartphone size="1.2em"/> Mobile App Preview</span>'],

    // Specific text content
    [/"⬇ Export CSV"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><Download size="1em"/> Export CSV</span>'],
    [/>⬇ Export CSV</g, '><Download size="1em" style={{marginRight: 4}}/> Export CSV<'],
    [/"⬇ Export PDF"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><Download size="1em"/> Export PDF</span>'],
    [/>⬇ Export PDF</g, '><Download size="1em" style={{marginRight: 4}}/> Export PDF<'],

    [/"🤝 Referral Leaderboard"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Handshake size="1em"/> Referral Leaderboard</span>'],
    [/"💰 Financial Summary"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Banknote size="1em"/> Financial Summary</span>'],
    [/"📅 Attendance Summary"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Calendar size="1em"/> Attendance Summary</span>'],
    [/"📅 Attendance Report"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><Calendar size="1em"/> Attendance Report</span>'],
    [/"🤜 1-on-1 Report"/g, '<span style={{display:"flex", alignItems:"center", gap:6}}><MessageCircle size="1em"/> 1-on-1 Report</span>'],

    // Arrays of medals
    [/\["🥇", "🥈", "🥉", "4️⃣", "5️⃣"\]/g, '[<Medal size="1em" color="#fbbf24"/>, <Medal size="1em" color="#94a3b8"/>, <Medal size="1em" color="#b45309"/>, <span style={{fontWeight:800}}>4</span>, <span style={{fontWeight:800}}>5</span>]'],

    // Icons used directly as text inside Elements
    [/<span style={{ fontSize: "20px" }}>🪪<\/span>/g, '<span style={{ fontSize: "20px" }}><IdCard size="1em" /></span>'],
    [/<span style={{ fontSize: "20px" }}>💳<\/span>/g, '<span style={{ fontSize: "20px" }}><CreditCard size="1em" /></span>'],
    [/<span style={{ fontSize: "20px" }}>📅<\/span>/g, '<span style={{ fontSize: "20px" }}><Calendar size="1em" /></span>'],

    // Event details row
    [/📅 \{event\.date\} &nbsp; ⏰ \{event\.time\} &nbsp; 📍 \{event\.venue\}/g, '<span style={{display:"flex", alignItems:"center", gap:4, display:"inline-flex"}}><Calendar size="1eM"/> {event.date}</span> &nbsp; <span style={{display:"flex", alignItems:"center", gap:4, display:"inline-flex"}}><Clock size="1em"/> {event.time}</span> &nbsp; <span style={{display:"flex", alignItems:"center", gap:4, display:"inline-flex"}}><MapPin size="1em"/> {event.venue}</span>'],

    // Sidebar app preview mock
    [/\["🏠", "👥", "🤝", "📅"\]\.map\(\(icon, i\) => \(/g, '[[<Home size="1em"/>, "Home"], [<Users size="1em"/>, "Members"], [<Handshake size="1em"/>, "Referrals"], [<Calendar size="1em"/>, "Events"]].map(([icon, label], i) => ('],

    // Link2 NetConnect
    [/>🔗</g, '><Link2 size="1em" /> <'],

    // Search placeholder
    [/"🔍 Search members by name or phone\.\.\."/g, '"Search members by name or phone..."'],
    [/"🔍 Search members by name or category\.\.\."/g, '"Search members by name or category..."'],

    // General fixes
    [/"📄 Invoice"/g, '<span style={{display:"flex", alignItems:"center", gap:4}}><FileText size="1em"/> Invoice</span>'],
    [/>📄 Invoice</g, '><FileText size="1em" style={{marginRight: 4}}/> Invoice<'],
    [/>← Back</g, '><ArrowLeft size="1em" style={{marginRight: 4}}/> Back<'],

    // General catchall for raw emojis inside tags
    // We've already replaced most specific formats.
];

for (const [find, replace] of replacements) {
    code = code.replace(find, replace);
}

// Remove remaining single emojis if any exist in loose text
const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}\u{1F004}-\u{1F0CF}\u{1F201}-\u{1F251}\u{1F900}-\u{1F9FF}\u{1FA70}-\u{1FAFF}\u{2300}-\u{23FF}\u{2500}-\u{25FF}\u{2B00}-\u{2BFF}\u{2900}-\u{297F}\u{2190}-\u{21FF}]/gu;
code = code.replace(emojiRegex, '');

// Ensure the lucide icons are imported
if (!code.includes('import { Building2')) {
    code = `import { Building2, Map as MapIcon, Building, Link2, Check, Smartphone, Mail, ArrowLeft, BarChart2, ClipboardList, Users, IdCard, Calendar, Banknote, Palette, LogOut, Handshake, Briefcase, RefreshCw, TrendingUp, Trophy, Medal, Download, Folder, AlertTriangle, MessageCircle, MapPin, CreditCard, Bell, Search, Hourglass, CheckCircle, XCircle, X, Clock, FileText, Home, ArrowUp, ArrowDown } from 'lucide-react';\n` + code;
}

fs.writeFileSync('community-networking-platform.jsx', code);
console.log('Done replacement');
