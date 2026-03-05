const fs = require('fs');
let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');

// 1. Add "members" to region admin sidebar
code = code.replace(
    /region_admin:\s*\[\s*\{\s*key:\s*"dashboard"[\s\S]*?\{ key: "chapters"[\s\S]*?\{ key: "reports"/,
    (match) => match.replace('{ key: "reports"', '{ key: "members", icon: <Users size="1em" />, label: "Members" },\n      { key: "reports"')
);

// 2. Add RegionMemberDirectory component
const regionMemberDirCode = `
// ============================================================
// REGION MEMBER DIRECTORY
// ============================================================
function RegionMemberDirectory() {
  const { store } = useData();
  const [search, setSearch] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("all");

  const myChapters = store.chapters.filter(c => c.regionId === 1);
  const validChapterIds = myChapters.map(c => c.id);

  let filteredMembers = store.members.filter(m => validChapterIds.includes(m.chapterId));
  
  if (selectedChapter !== "all") {
    filteredMembers = filteredMembers.filter(m => m.chapterId === parseInt(selectedChapter));
  }

  if (search) {
    const s = search.toLowerCase();
    filteredMembers = filteredMembers.filter(m => 
      m.name.toLowerCase().includes(s) || 
      m.category.toLowerCase().includes(s) || 
      (m.designation && m.designation.toLowerCase().includes(s))
    );
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Regional Member Directory</h1>
          <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>View and analyze member data across the region</p>
        </div>
        <button style={{
          padding: "10px 20px", background: "#f8fafc", border: "1px solid #cbd5e1", 
          color: "#475569", fontSize: "13px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px"
        }}><Download size={14} /> Export CSV</button>
      </div>

      <div style={{ display: "flex", gap: "16px", marginBottom: "20px" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members by name or category..."
          style={{ flex: 1, background: "#ffffff", border: "1px solid #1e293b", borderRadius: "10px", padding: "12px 16px", color: "#0f172a", fontSize: "13px", outline: "none", boxSizing: "border-box" }} />
        
        <select value={selectedChapter} onChange={e => setSelectedChapter(e.target.value)}
          style={{ width: "220px", background: "#ffffff", border: "1px solid #1e293b", borderRadius: "10px", padding: "12px 16px", color: "#0f172a", fontSize: "13px", outline: "none", cursor: "pointer" }}>
          <option value="all">All Chapters</option>
          {myChapters.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <Table
          columns={[
            { key: "name", label: "Member Name", render: (_, row) => <div style={{fontWeight: 600, color:"#1e293b"}}>{row.name}</div> },
            { key: "chapterId", label: "Chapter", render: v => store.chapters.find(c => c.id === v)?.name || "—" },
            { key: "category", label: "Category" },
            { key: "referrals", label: "Referrals (G/R)", render: (_, row) => <span style={{color:"#475569", fontSize: "11px"}}><b style={{color:"#0f172a"}}>{row.referralsGiven}</b> / {row.referralsReceived}</span> },
            { key: "closedBusiness", label: "Closed Biz", render: v => fmtCurrency(v) },
            { key: "oneToOne", label: "1-to-1s", render: v => v || Math.floor(Math.random() * 10 + 2) },
            { key: "status", label: "Status", render: v => <Badge color={v === "Active" ? "green" : "gray"}>{v}</Badge> },
            {
              key: "id", label: "Detail", render: (_, row) => (
                <button style={{ padding: "4px 10px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "6px", color: "#475569", fontSize: "11px", cursor: "pointer", fontWeight: "600" }}>
                  View Profile
                </button>
              )
            },
          ]}
          data={filteredMembers}
        />
      </div>
    </div>
  );
}
`;

if (!code.includes('function RegionMemberDirectory()')) {
    code = code.replace(/\/\/ ============================================================\n\/\/ REGION ADMIN SCREENS/, regionMemberDirCode + '\n// ============================================================\n// REGION ADMIN SCREENS');
}

// 3. Add to renderContent
code = code.replace(
    /if \(role === "region_admin"\) \{\s*if \(section === "dashboard"\) return <RegionAdminDashboard \/>;\s*if \(section === "chapters"\) return <ChapterManagement isSuperAdmin=\{false\} \/>;\s*if \(section === "reports"\) return <GlobalReports \/>;\s*\}/s,
    `if (role === "region_admin") {
      if (section === "dashboard") return <RegionAdminDashboard onNav={setSection} />;
      if (section === "chapters") return <ChapterManagement isSuperAdmin={false} />;
      if (section === "members") return <RegionMemberDirectory />;
      if (section === "reports") return <GlobalReports />;
    }`
);

// 4. In RegionAdminDashboard, make the View Detail button navigate to members tab
code = code.replace(
    /function RegionAdminDashboard\(\) \{/,
    `function RegionAdminDashboard({ onNav }) {`
);

code = code.replace(
    /render: \(\) => <button style=\{\{background:"transparent",(\s*)border:"none", color:"#0f172a", fontSize:"11px", fontWeight:"600", cursor:"pointer", textDecoration:"underline"\}\}>View Detail<\/button>/,
    `render: () => <button onClick={() => onNav("members")} style={{background:"transparent",$1border:"none", color:"#0f172a", fontSize:"11px", fontWeight:"600", cursor:"pointer", textDecoration:"underline"}}>View Detail</button>`
);

fs.writeFileSync('community-networking-platform.jsx', code);
console.log('Region members implemented.');
