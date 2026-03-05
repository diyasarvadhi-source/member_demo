const fs = require('fs');

let code = fs.readFileSync('community-networking-platform.jsx', 'utf8');

const stackedBarChartCode = `
// Stacked Bar Chart
function StackedBarChart({ data, colors }) {
  const w = 340, h = 120, pad = 20;
  const max = Math.max(...data.map(d => d.values.reduce((a,v)=>a+v,0))) || 1;
  const barW = (w - pad * 2) / data.length - 8;
  return (
    <svg width="100%" viewBox={\`0 0 \${w} \${h}\`}>
      {data.map((d, i) => {
        const x = pad + i * ((w - pad * 2) / data.length) + 4;
        let cY = h - pad;
        return (
          <g key={i}>
            {d.values.map((v, j) => {
              const bh = ((v / max) * (h - pad * 2));
              cY -= bh;
              return <rect key={j} x={x} y={cY} width={barW} height={bh} rx="2" fill={colors[j]} opacity="0.9" />;
            })}
            <text x={x + barW / 2} y={h - 2} textAnchor="middle" fontSize="10" fill="#64748b">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
`;

if (!code.includes('function StackedBarChart')) {
    code = code.replace(/(\/\/ ============================================================\n\/\/ SHARED COMPONENTS)/, stackedBarChartCode + '\n$1');
}

const newRegionAdminDashboard = `function RegionAdminDashboard() {
  const { store } = useData();
  const [trendPeriod, setTrendPeriod] = useState("monthly");
  const myChapters = store.chapters.filter(c => c.regionId === 1);
  
  // Stats
  const totalMembers = myChapters.reduce((s, c) => s + c.members, 0);
  const totalReferrals = myChapters.reduce((s, c) => s + c.referrals, 0);
  const totalClosedBusiness = myChapters.reduce((s, c) => s + c.closedBusiness, 0);
  
  // Aggregate 1-to-1s across region (mocked for demo)
  const totalOneToOnes = store.members.reduce((s, m) => m.chapterId === 1 || m.chapterId <= myChapters.length ? s + (m.oneToOne || 0) : s, 0) || 184; 
  
  // Visitor conversion %
  let visitorsCount = 0;
  let visitorsApproved = 0;
  store.visitors.forEach(v => {
      visitorsCount++;
      if (v.status === "Approved") visitorsApproved++;
  });
  const avgConversion = visitorsCount ? Math.round((visitorsApproved / visitorsCount) * 100) : 65;

  const stackData = myChapters.map(c => ({
    label: c.name.split(" ")[0],
    values: [c.referrals * 0.4, c.referrals * 0.6] // received, given
  }));
  
  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Regional Analytics Dashboard</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Comprehensive performance monitor for {myChapters.length} active chapters</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
        <KPICard icon={<Building size="1em" />} label="Total Chapters" value={myChapters.length} color="#0f172a" />
        <KPICard icon={<Users size="1em" />} label="Total Members" value={fmt(totalMembers)} sub="+12 Period-over-Period" color="#0f172a" />
        <KPICard icon={<Handshake size="1em" />} label="Referral Volume" value={fmt(totalReferrals)} sub="Totals given & received" color="#0f172a" trend={6.8} />
        <KPICard icon={<Briefcase size="1em" />} label="Closed Business" value={fmtCurrency(totalClosedBusiness)} sub="Total value generated" color="#0f172a" trend={9.1} />
        <KPICard icon={<MessageCircle size="1em" />} label="1-to-1 Engagement" value={totalOneToOnes} sub="Aggregated region meetings" color="#0f172a" trend={5.4} />
        <KPICard icon={<IdCard size="1em" />} label="Visitor Conversion" value={\`\${avgConversion}%\`} sub="Avg. across all chapters" color="#0f172a" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
        {/* Trend Analysis */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: 0 }}> Engagement & Trend Analysis</h3>
            <div style={{ display: "flex", gap: "6px" }}>
              {["weekly", "monthly", "quarterly"].map(p => (
                <button key={p} onClick={() => setTrendPeriod(p)} style={{
                  padding: "4px 10px", border: "1px solid #cbd5e1", cursor: "pointer", fontSize: "11px", fontWeight: 600,
                  background: trendPeriod === p ? "#0f172a" : "#f8fafc", color: trendPeriod === p ? "#fff" : "#475569",
                }}>{p.charAt(0).toUpperCase() + p.slice(1)}</button>
              ))}
            </div>
          </div>
          <LineChart data={store.referralTrend[trendPeriod]} color="#0f172a" />
        </div>
        
        {/* Stacked Bar Chart for Given vs Received */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: "20px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: "0 0 16px" }}> Comparison: Referrals Given vs Received</h3>
          <div style={{display: "flex", gap: "12px", marginBottom: "12px", fontSize: "11px"}}>
            <span style={{color: "#475569", display: "flex", alignItems: "center"}}><span style={{display:"inline-block", width:8, height:8, background:"#0f172a", marginRight:4}}></span>Given</span>
            <span style={{color: "#475569", display: "flex", alignItems: "center"}}><span style={{display:"inline-block", width:8, height:8, background:"#94a3b8", marginRight:4}}></span>Received</span>
          </div>
          <StackedBarChart data={stackData} colors={["#94a3b8", "#0f172a"]} />
        </div>
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: "20px", marginBottom: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: 0 }}> Chapter-Level Analytics Drill-down</h3>
          <button style={{ padding: "6px 14px", background: "#f8fafc", border: "1px solid #cbd5e1", color: "#475569", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "4px" }}><Download size="12" /> Export Report</button>
        </div>
        <Table
          columns={[
            { key: "name", label: "Chapter Overview" },
            { key: "members", label: "Members & Growth", render: v => <div style={{display:"flex", flexDirection:"column"}}><span>{v}</span><span style={{fontSize:"10px", color:"#10b981", fontWeight: 500}}>+{Math.floor(v*0.1)} new</span></div> },
            { key: "referrals", label: "Referrals (G/R)", render: v => <span style={{color:"#475569"}}><b style={{color:"#0f172a"}}>{Math.floor(v*0.6)}</b> / {Math.floor(v*0.4)}</span> },
            { key: "oneToOne", label: "1-to-1 Engagements", render: (_, row) => Math.floor(row.members * 1.5) },
            { key: "visitors", label: "Visitor Conversion", render: (_, row) => <Badge color={row.attendance >= 70 ? "green" : "gray"}>{row.attendance >= 70 ? "68%" : "42%"}</Badge> },
            { key: "closedBusiness", label: "Closed Business", render: v => fmtCurrency(v) },
            { key: "actions", label: "Analytics", render: () => <button style={{background:"transparent", border:"none", color:"#0f172a", fontSize:"11px", fontWeight:"600", cursor:"pointer", textDecoration:"underline"}}>View Detail</button> }
          ]}
          data={myChapters}
        />
      </div>
    </div>
  );
}`;

const oldRegionAdminRegex = /function RegionAdminDashboard\(\) \{[\s\S]*?(?=\/\/ ============================================================\n\/\/ CHAPTER ADMIN SCREENS)/;
code = code.replace(oldRegionAdminRegex, newRegionAdminDashboard + '\n\n');

fs.writeFileSync('community-networking-platform.jsx', code);
console.log('Update Complete');
