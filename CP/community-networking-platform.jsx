import { Building2, Map as MapIcon, Building, Link2, Check, Smartphone, Mail, ArrowLeft, BarChart2, ClipboardList, Users, IdCard, Calendar, Banknote, Palette, LogOut, Handshake, Briefcase, RefreshCw, TrendingUp, Trophy, Medal, Download, Folder, AlertTriangle, MessageCircle, MapPin, CreditCard, Bell, Search, Hourglass, CheckCircle, XCircle, X, Clock, FileText, Home, ArrowUp, ArrowDown } from 'lucide-react';
import { useState, useEffect, useRef, createContext, useContext } from "react";

// ============================================================
// MOCK DATA
// ============================================================
const MOCK_DATA = {
  regions: [
    { id: 1, name: "North Region", chapters: 8, members: 312, referrals: 540, closedBusiness: 1820000, attendance: 72, status: "Active" },
    { id: 2, name: "South Region", chapters: 6, members: 241, referrals: 398, closedBusiness: 1340000, attendance: 68, status: "Active" },
    { id: 3, name: "East Region", chapters: 5, members: 198, referrals: 310, closedBusiness: 980000, attendance: 75, status: "Active" },
    { id: 4, name: "West Region", chapters: 7, members: 278, referrals: 462, closedBusiness: 1560000, attendance: 70, status: "Active" },
    { id: 5, name: "Central Region", chapters: 4, members: 152, referrals: 240, closedBusiness: 720000, attendance: 65, status: "Inactive" },
  ],
  chapters: [
    { id: 1, regionId: 1, name: "Alpha Chapter", members: 45, referrals: 78, closedBusiness: 280000, attendance: 76, visitors: 8, status: "Active" },
    { id: 2, regionId: 1, name: "Beta Chapter", members: 38, referrals: 62, closedBusiness: 210000, attendance: 71, visitors: 5, status: "Active" },
    { id: 3, regionId: 1, name: "Gamma Chapter", members: 52, referrals: 94, closedBusiness: 340000, attendance: 80, visitors: 12, status: "Active" },
    { id: 4, regionId: 2, name: "Delta Chapter", members: 41, referrals: 70, closedBusiness: 240000, attendance: 68, visitors: 6, status: "Active" },
    { id: 5, regionId: 2, name: "Epsilon Chapter", members: 35, referrals: 55, closedBusiness: 180000, attendance: 65, visitors: 4, status: "Active" },
    { id: 6, regionId: 3, name: "Zeta Chapter", members: 48, referrals: 82, closedBusiness: 310000, attendance: 78, visitors: 9, status: "Active" },
    { id: 7, regionId: 4, name: "Theta Chapter", members: 44, referrals: 74, closedBusiness: 260000, attendance: 72, visitors: 7, status: "Active" },
  ],
  members: [
    { id: 1, chapterId: 1, name: "Rajesh Kumar", phone: "9876543210", email: "rajesh@example.com", category: "Real Estate", designation: "VP", referralsGiven: 12, referralsReceived: 8, closedBusiness: 45000, oneToOne: 6, status: "Active", joinDate: "2024-01-15", membershipExpiry: "2025-01-15" },
    { id: 2, chapterId: 1, name: "Priya Sharma", phone: "9876543211", email: "priya@example.com", category: "Finance", designation: "Secretary/Treasurer", referralsGiven: 9, referralsReceived: 11, closedBusiness: 38000, oneToOne: 8, status: "Active", joinDate: "2024-02-20", membershipExpiry: "2025-02-20" },
    { id: 3, chapterId: 1, name: "Amit Patel", phone: "9876543212", email: "amit@example.com", category: "IT Services", designation: "Attendance Coordinator", referralsGiven: 15, referralsReceived: 7, closedBusiness: 52000, oneToOne: 4, status: "Active", joinDate: "2024-03-10", membershipExpiry: "2025-03-10" },
    { id: 4, chapterId: 1, name: "Sunita Verma", phone: "9876543213", email: "sunita@example.com", category: "Healthcare", designation: null, referralsGiven: 6, referralsReceived: 10, closedBusiness: 28000, oneToOne: 5, status: "Active", joinDate: "2024-04-05", membershipExpiry: "2025-04-05" },
    { id: 5, chapterId: 1, name: "Vikram Singh", phone: "9876543214", email: "vikram@example.com", category: "Legal", designation: null, referralsGiven: 8, referralsReceived: 6, closedBusiness: 35000, oneToOne: 7, status: "Active", joinDate: "2024-05-12", membershipExpiry: "2025-05-12" },
    { id: 6, chapterId: 1, name: "Meera Joshi", phone: "9876543215", email: "meera@example.com", category: "Education", designation: null, referralsGiven: 4, referralsReceived: 5, closedBusiness: 18000, oneToOne: 3, status: "Inactive", joinDate: "2024-06-18", membershipExpiry: "2025-06-18" },
  ],
  visitors: [
    { id: 1, chapterId: 1, name: "Deepak Mehta", phone: "9876540001", email: "deepak@example.com", referredBy: "Rajesh Kumar", category: "Manufacturing", visitDate: "2026-02-10", status: "Pending" },
    { id: 2, chapterId: 1, name: "Kavya Nair", phone: "9876540002", email: "kavya@example.com", referredBy: "Priya Sharma", category: "Marketing", visitDate: "2026-02-12", status: "Pending" },
    { id: 3, chapterId: 1, name: "Rohit Gupta", phone: "9876540003", email: "rohit@example.com", referredBy: "Amit Patel", category: "Construction", visitDate: "2026-02-05", status: "Approved" },
    { id: 4, chapterId: 1, name: "Neha Kapoor", phone: "9876540004", email: "neha@example.com", referredBy: "Sunita Verma", category: "Retail", visitDate: "2026-01-28", status: "Rejected" },
  ],
  events: [
    { id: 1, chapterId: 1, name: "Monthly Networking Meet", date: "2026-03-05", time: "07:00 AM", venue: "The Grand Ballroom, Mumbai", registered: 38, attended: 32, total: 45, status: "Upcoming" },
    { id: 2, chapterId: 1, name: "Annual Business Summit", date: "2026-02-20", time: "09:00 AM", venue: "Convention Center, Pune", registered: 45, attended: 40, total: 45, status: "Completed" },
    { id: 3, chapterId: 1, name: "Visitor Orientation Day", date: "2026-02-15", time: "06:30 AM", venue: "Chapter Hall, Mumbai", registered: 28, attended: 25, total: 45, status: "Completed" },
    { id: 4, chapterId: 1, name: "Leadership Workshop", date: "2026-03-18", time: "10:00 AM", venue: "Business Park, Navi Mumbai", registered: 22, attended: 0, total: 45, status: "Upcoming" },
  ],
  payments: [
    { id: 1, memberId: 1, memberName: "Rajesh Kumar", amount: 12000, type: "Annual Renewal", dueDate: "2026-01-15", paidDate: "2026-01-14", status: "Approved" },
    { id: 2, memberId: 4, memberName: "Sunita Verma", amount: 12000, type: "Annual Renewal", dueDate: "2026-02-05", paidDate: "2026-02-20", status: "Pending" },
    { id: 3, memberId: 5, memberName: "Vikram Singh", amount: 12000, type: "Annual Renewal", dueDate: "2026-02-12", paidDate: "2026-02-20", status: "Pending" },
    { id: 4, memberId: 6, memberName: "Meera Joshi", amount: 12000, type: "Annual Renewal", dueDate: "2026-01-18", paidDate: null, status: "Overdue" },
  ],
  referrals: [
    { id: 1, giver: "Rajesh Kumar", receiver: "Priya Sharma", category: "Finance", value: 50000, status: "Closed", date: "2026-01-20" },
    { id: 2, giver: "Amit Patel", receiver: "Vikram Singh", category: "Legal", value: 30000, status: "In Progress", date: "2026-02-01" },
    { id: 3, giver: "Priya Sharma", receiver: "Amit Patel", category: "IT Services", value: 75000, status: "Closed", date: "2026-01-15" },
    { id: 4, giver: "Sunita Verma", receiver: "Rajesh Kumar", category: "Real Estate", value: 120000, status: "Pending", date: "2026-02-10" },
    { id: 5, giver: "Vikram Singh", receiver: "Meera Joshi", category: "Education", value: 20000, status: "Closed", date: "2026-02-05" },
  ],
  referralTrend: {
    weekly: [
      { label: "W1", value: 32 }, { label: "W2", value: 28 }, { label: "W3", value: 45 }, { label: "W4", value: 38 },
      { label: "W5", value: 52 }, { label: "W6", value: 41 }, { label: "W7", value: 48 }, { label: "W8", value: 55 },
    ],
    monthly: [
      { label: "Sep", value: 120 }, { label: "Oct", value: 145 }, { label: "Nov", value: 132 },
      { label: "Dec", value: 118 }, { label: "Jan", value: 158 }, { label: "Feb", value: 172 },
    ],
    quarterly: [
      { label: "Q1 2025", value: 380 }, { label: "Q2 2025", value: 420 }, { label: "Q3 2025", value: 465 }, { label: "Q4 2025", value: 510 },
    ],
  },
};

// ============================================================
// UTILITY HELPERS
// ============================================================
const fmt = (n) => n?.toLocaleString("en-IN") ?? "0";
const fmtCurrency = (n) => `₹${(n / 100000).toFixed(1)}L`;

// ============================================================
// MINI LINE CHART COMPONENT
// ============================================================
function LineChart({ data, color = "#6366f1" }) {
  const w = 340, h = 120, pad = 20;
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const xStep = (w - pad * 2) / (data.length - 1);
  const yRange = max - min || 1;
  const points = data.map((d, i) => ({
    x: pad + i * xStep,
    y: h - pad - ((d.value - min) / yRange) * (h - pad * 2),
  }));
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaD = `${pathD} L ${points[points.length - 1].x} ${h - pad} L ${points[0].x} ${h - pad} Z`;

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`grad-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#grad-${color.replace("#", "")})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill={color} stroke="#fff" strokeWidth="2" />
      ))}
      {data.map((d, i) => (
        <text key={i} x={points[i].x} y={h - 2} textAnchor="middle" fontSize="10" fill="#64748b">{d.label}</text>
      ))}
    </svg>
  );
}

// Bar chart
function BarChart({ data, color = "#6366f1" }) {
  const w = 340, h = 120, pad = 20;
  const max = Math.max(...data.map(d => d.value));
  const barW = (w - pad * 2) / data.length - 4;
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
      {data.map((d, i) => {
        const bh = ((d.value / max) * (h - pad * 2));
        const x = pad + i * ((w - pad * 2) / data.length) + 2;
        return (
          <g key={i}>
            <rect x={x} y={h - pad - bh} width={barW} height={bh} rx="3" fill={color} opacity="0.8" />
            <text x={x + barW / 2} y={h - 2} textAnchor="middle" fontSize="10" fill="#64748b">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}


// Stacked Bar Chart
function StackedBarChart({ data, colors }) {
  const w = 340, h = 120, pad = 20;
  const max = Math.max(...data.map(d => d.values.reduce((a,v)=>a+v,0))) || 1;
  const barW = (w - pad * 2) / data.length - 8;
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`}>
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

// ============================================================
// SHARED COMPONENTS
// ============================================================
function KPICard({ icon, label, value, sub, color = "#6366f1", trend }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
      border: "1px solid #e2e8f0",
      borderRadius: "14px",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      position: "relative",
      overflow: "hidden",
      transition: "transform 0.2s, box-shadow 0.2s",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 32px ${color}33`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: color, opacity: 0.08 }} />
      <div style={{ fontSize: 22 }}>{icon}</div>
      <div style={{ color: "#475569", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
      <div style={{ color: "#0f172a", fontSize: "26px", fontWeight: 700, fontFamily: "'DM Mono', monospace" }}>{value}</div>
      {sub && <div style={{ color: color, fontSize: "12px", fontWeight: 500 }}>{sub}</div>}
      {trend && <div style={{ color: trend > 0 ? "#22c55e" : "#ef4444", fontSize: "12px" }}>{trend > 0 ? "" : ""} {Math.abs(trend)}% vs last month</div>}
    </div>
  );
}

function Badge({ children, color = "#6366f1" }) {
  const colorMap = {
    green: { bg: "#dcfce7", text: "#166534", border: "#bbf7d0" },
    red: { bg: "#fee2e2", text: "#991b1b", border: "#fecaca" },
    yellow: { bg: "#fef3c7", text: "#92400e", border: "#fde68a" },
    blue: { bg: "#dbeafe", text: "#1e40af", border: "#bfdbfe" },
    gray: { bg: "#f1f5f9", text: "#475569", border: "#1e293b" },
  };
  const c = colorMap[color] || colorMap.gray;
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      borderRadius: "20px", padding: "2px 10px", fontSize: "11px", fontWeight: 600,
    }}>{children}</span>
  );
}

function Table({ columns, data, onRowClick }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #1e293b" }}>
            {columns.map(c => (
              <th key={c.key} style={{ padding: "10px 14px", textAlign: "left", color: "#475569", fontWeight: 600, fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.06em", whiteSpace: "nowrap" }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}
              onClick={() => onRowClick && onRowClick(row)}
              style={{
                borderBottom: "1px solid #1e293b",
                cursor: onRowClick ? "pointer" : "default",
                transition: "background 0.15s",
              }}
              onMouseEnter={e => { if (onRowClick) e.currentTarget.style.background = "#f1f5f9"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
            >
              {columns.map(c => (
                <td key={c.key} style={{ padding: "12px 14px", color: "#1e293b", whiteSpace: "nowrap" }}>
                  {c.render ? c.render(row[c.key], row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.4)", zIndex: 1000,
      display: "flex", alignItems: "center", justifyContent: "center", padding: "20px",
    }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px",
        width: "100%", maxWidth: "600px", maxHeight: "80vh", overflow: "auto",
      }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #1e293b", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ color: "#0f172a", fontSize: "16px", fontWeight: 700, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#475569", fontSize: "20px", cursor: "pointer" }}>×</button>
        </div>
        <div style={{ padding: "24px" }}>{children}</div>
      </div>
    </div>
  );
}

function FormField({ label, type = "text", value, onChange, options, placeholder }) {
  const inputStyle = {
    width: "100%", background: "#f1f5f9", border: "1px solid #e2e8f0",
    borderRadius: "8px", padding: "10px 12px", color: "#0f172a", fontSize: "13px",
    outline: "none", boxSizing: "border-box",
  };
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ display: "block", color: "#64748b", fontSize: "12px", fontWeight: 600, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
      {type === "select" ? (
        <select value={value} onChange={e => onChange(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3} style={{ ...inputStyle, resize: "vertical" }} />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={inputStyle} />
      )}
    </div>
  );
}

// ============================================================
// LOGIN SCREEN
// ============================================================
function LoginScreen({ onLogin }) {
  const [role, setRole] = useState("super_admin");
  const [method, setMethod] = useState("mobile");
  const [contact, setContact] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const roles = [
    { value: "super_admin", label: "Super Admin", icon: <Building2 size="1em" />, desc: "National oversight" },
    { value: "region_admin", label: "Region Admin", icon: <MapIcon size="1em" />, desc: "Regional management" },
    { value: "chapter_admin", label: "Chapter Admin", icon: <Building size="1em" />, desc: "Chapter operations" },
  ];

  const sendOtp = () => {
    if (!contact) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1200);
  };

  const verify = () => {
    if (otp.length < 4) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(role); }, 1000);
  };

  return (
    <div style={{
      minHeight: "100vh", background: "#f8fafc",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Inter', sans-serif",
      backgroundImage: "radial-gradient(ellipse at 20% 50%, #93c5fd44 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #a5b4fc44 0%, transparent 60%)",
    }}>
      <div style={{ width: "100%", maxWidth: "420px", padding: "20px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{
            width: 64, height: 64, background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "18px", margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "28px", boxShadow: "0 0 40px #6366f144",
          }}><Link2 size="1em" /> </div>
          <h1 style={{ color: "#0f172a", fontSize: "24px", fontWeight: 800, margin: "0 0 4px" }}>NetConnect</h1>
          <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Community Networking Platform</p>
        </div>

        <div style={{ background: "linear-gradient(135deg, #ffffff, #f8fafc)", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "32px" }}>
          {step === 1 ? (
            <>
              <h2 style={{ color: "#0f172a", fontSize: "18px", fontWeight: 700, margin: "0 0 24px" }}>Sign In</h2>

              {/* Role selector */}
              <div style={{ marginBottom: "20px" }}>
                <label style={{ color: "#64748b", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "10px" }}>Select Role</label>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  {roles.map(r => (
                    <div key={r.value} onClick={() => setRole(r.value)}
                      style={{
                        padding: "12px 16px", borderRadius: "10px", cursor: "pointer", display: "flex", alignItems: "center", gap: "12px",
                        border: `1px solid ${role === r.value ? "#6366f1" : "#e2e8f0"}`,
                        background: role === r.value ? "#6366f122" : "transparent",
                        transition: "all 0.15s",
                      }}>
                      <span style={{ fontSize: "20px" }}>{r.icon}</span>
                      <div>
                        <div style={{ color: "#0f172a", fontSize: "13px", fontWeight: 600 }}>{r.label}</div>
                        <div style={{ color: "#475569", fontSize: "11px" }}>{r.desc}</div>
                      </div>
                      {role === r.value && <span style={{ marginLeft: "auto", color: "#6366f1", fontSize: "18px" }}><Check size="1em" /></span>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Login method */}
              {(role === "region_admin" || role === "chapter_admin" || role === "super_admin") && (
                <div style={{ marginBottom: "16px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {["mobile", "email"].map(m => (
                      <button key={m} onClick={() => setMethod(m)} style={{
                        flex: 1, padding: "8px", borderRadius: "8px", fontSize: "12px", fontWeight: 600, cursor: "pointer",
                        border: `1px solid ${method === m ? "#6366f1" : "#e2e8f0"}`,
                        background: method === m ? "#6366f1" : "transparent",
                        color: method === m ? "#fff" : "#64748b",
                        transition: "all 0.15s", textTransform: "capitalize",
                      }}>{m === "mobile" ? <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Smartphone size="1em" /> Mobile OTP</span> : <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Mail size="1em" /> Email OTP</span>}</button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginBottom: "20px" }}>
                <label style={{ color: "#64748b", fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: "8px" }}>{method === "mobile" ? "Mobile Number" : "Email Address"}</label>
                <input
                  type={method === "mobile" ? "tel" : "email"}
                  placeholder={method === "mobile" ? "Enter mobile number" : "Enter email address"}
                  value={contact} onChange={e => setContact(e.target.value)}
                  style={{ width: "100%", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px 16px", color: "#0f172a", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                />
              </div>

              <button onClick={sendOtp} disabled={loading || !contact} style={{
                width: "100%", padding: "14px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700,
                cursor: loading || !contact ? "not-allowed" : "pointer", opacity: loading || !contact ? 0.7 : 1,
                transition: "opacity 0.15s",
              }}>
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </>
          ) : (
            <>
              <button onClick={() => setStep(1)} style={{ background: "none", border: "none", color: "#6366f1", fontSize: "13px", cursor: "pointer", marginBottom: "16px", padding: 0 }}><ArrowLeft size="1em" style={{ marginRight: 4 }} /> Back</button>
              <h2 style={{ color: "#0f172a", fontSize: "18px", fontWeight: 700, margin: "0 0 8px" }}>Enter OTP</h2>
              <p style={{ color: "#475569", fontSize: "13px", marginBottom: "24px" }}>OTP sent to {contact}</p>

              <input
                type="text" placeholder="Enter 6-digit OTP" maxLength={6}
                value={otp} onChange={e => setOtp(e.target.value)}
                style={{ width: "100%", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "14px 16px", color: "#0f172a", fontSize: "20px", letterSpacing: "0.3em", textAlign: "center", outline: "none", marginBottom: "20px", boxSizing: "border-box" }}
              />

              <button onClick={verify} disabled={loading} style={{
                width: "100%", padding: "14px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1,
              }}>
                {loading ? "Verifying..." : "Verify & Login"}
              </button>
              <p style={{ color: "#475569", fontSize: "12px", textAlign: "center", marginTop: "12px" }}>Demo: Enter any 4+ digit code</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SIDEBAR COMPONENT
// ============================================================
function Sidebar({ role, activeSection, onNav, onLogout, themeColor }) {
  const navItems = {
    super_admin: [
      { key: "dashboard", icon: <BarChart2 size="1em" />, label: "Dashboard" },
      { key: "regions", icon: <MapIcon size="1em" />, label: "Regions" },
      { key: "chapters", icon: <Building size="1em" />, label: "Chapters" },
      { key: "reports", icon: <ClipboardList size="1em" />, label: "Reports" },
    ],
    region_admin: [
      { key: "dashboard", icon: <BarChart2 size="1em" />, label: "Dashboard" },
      { key: "chapters", icon: <Building size="1em" />, label: "Chapters" },
      { key: "members", icon: <Users size="1em" />, label: "Members" },
      { key: "reports", icon: <ClipboardList size="1em" />, label: "Reports" },
    ],
    chapter_admin: [
      { key: "dashboard", icon: <BarChart2 size="1em" />, label: "Dashboard" },
      { key: "members", icon: <Users size="1em" />, label: "Members" },
      { key: "visitors", icon: <IdCard size="1em" />, label: "Visitors" },
      { key: "events", icon: <Calendar size="1em" />, label: "Events" },
      { key: "finance", icon: <Banknote size="1em" />, label: "Finance" },
      { key: "reports", icon: <ClipboardList size="1em" />, label: "Reports" },
      { key: "branding", icon: <Palette size="1em" />, label: "Branding" },
    ],
  };

  const roleLabels = { super_admin: "Super Admin", region_admin: "Region Admin", chapter_admin: "Chapter Admin" };
  const roleIcons = { super_admin: <Building2 size="1em" />, region_admin: <MapIcon size="1em" />, chapter_admin: <Building size="1em" /> };
  const accent = themeColor || "#6366f1";

  return (
    <div style={{
      width: "220px", minHeight: "100vh", background: "#ffffff",
      borderRight: "1px solid #1e293b", display: "flex", flexDirection: "column",
      position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: 36, height: 36, background: `linear-gradient(135deg, ${accent}, ${accent}bb)`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}><Link2 size="1em" /> </div>
          <div>
            <div style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700 }}>NetConnect</div>
            <div style={{ color: "#475569", fontSize: "10px" }}>Admin Portal</div>
          </div>
        </div>
      </div>

      {/* Role badge */}
      <div style={{ padding: "14px 20px", borderBottom: "1px solid #1e293b" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f1f5f9", borderRadius: "8px", padding: "10px 12px" }}>
          <span style={{ fontSize: "16px" }}>{roleIcons[role]}</span>
          <div>
            <div style={{ color: "#0f172a", fontSize: "12px", fontWeight: 600 }}>{roleLabels[role]}</div>
            <div style={{ color: "#475569", fontSize: "10px" }}>
              {role === "region_admin" ? "North Region" : role === "chapter_admin" ? "Alpha Chapter" : "All Regions"}
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: "12px 12px", flex: 1 }}>
        {navItems[role].map(item => (
          <button key={item.key} onClick={() => onNav(item.key)}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: "10px",
              padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer",
              background: activeSection === item.key ? `${accent}20` : "transparent",
              color: activeSection === item.key ? accent : "#475569",
              fontSize: "13px", fontWeight: activeSection === item.key ? 600 : 500,
              marginBottom: "2px", textAlign: "left", transition: "all 0.15s",
              borderLeft: activeSection === item.key ? `3px solid ${accent}` : "3px solid transparent",
            }}
            onMouseEnter={e => { if (activeSection !== item.key) e.currentTarget.style.background = "#f1f5f9"; e.currentTarget.style.color = "#1e293b"; }}
            onMouseLeave={e => { if (activeSection !== item.key) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#475569"; } }}
          >
            <span style={{ fontSize: "16px" }}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div style={{ padding: "16px 12px", borderTop: "1px solid #1e293b" }}>
        <button onClick={onLogout} style={{
          width: "100%", display: "flex", alignItems: "center", gap: "10px",
          padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer",
          background: "transparent", color: "#475569", fontSize: "13px", fontWeight: 500,
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "#450a0a22"; e.currentTarget.style.color = "#ef4444"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#475569"; }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 8 }}><LogOut size="1em" /> Sign Out</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================
// SUPER ADMIN SCREENS
// ============================================================
function SuperAdminDashboard() {
  const { store } = useData();
  const [trendPeriod, setTrendPeriod] = useState("monthly");
  const [expandedRegion, setExpandedRegion] = useState(null);

  const totalChapters = store.regions.reduce((s, r) => s + r.chapters, 0);
  const totalMembers = store.regions.reduce((s, r) => s + r.members, 0);
  const totalReferrals = store.regions.reduce((s, r) => s + r.referrals, 0);
  const totalBusiness = store.regions.reduce((s, r) => s + r.closedBusiness, 0);

  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>National Dashboard</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Real-time overview across all regions and chapters</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
        <KPICard icon=<MapIcon size="1em" /> label="Total Regions" value={store.regions.length} sub="+0 this month" color="#6366f1" />
        <KPICard icon=<Building size="1em" /> label="Total Chapters" value={totalChapters} sub="Active chapters" color="#8b5cf6" />
        <KPICard icon=<Users size="1em" /> label="Total Members" value={fmt(totalMembers)} sub="Across all chapters" color="#3b82f6" trend={4.2} />
        <KPICard icon={<Handshake size="1em" />} label="Total Referrals" value={fmt(totalReferrals)} sub="This quarter" color="#06b6d4" trend={8.1} />
        <KPICard icon={<Briefcase size="1em" />} label="Closed Business" value={fmtCurrency(totalBusiness)} sub="Total recorded value" color="#10b981" trend={12.3} />
        <KPICard icon={<RefreshCw size="1em" />} label="Renewal Rate" value="87.4%" sub="Last 30 days" color="#f59e0b" trend={2.1} />
      </div>

      {/* Referral Trend Chart */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "24px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: 0 }}> Referral Trends</h3>
            <div style={{ display: "flex", gap: "6px" }}>
              {["weekly", "monthly", "quarterly"].map(p => (
                <button key={p} onClick={() => setTrendPeriod(p)} style={{
                  padding: "4px 10px", borderRadius: "6px", border: "none", cursor: "pointer", fontSize: "11px", fontWeight: 600,
                  background: trendPeriod === p ? "#6366f1" : "#f1f5f9",
                  color: trendPeriod === p ? "#fff" : "#475569",
                }}>{p.charAt(0).toUpperCase() + p.slice(1)}</button>
              ))}
            </div>
          </div>
          <LineChart data={store.referralTrend[trendPeriod]} color="#6366f1" />
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: "0 0 16px" }}> Referral Leaderboard</h3>
          {store.members.sort((a, b) => b.referralsGiven - a.referralsGiven).slice(0, 5).map((m, i) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "8px 0", borderBottom: i < 4 ? "1px solid #1e293b" : "none" }}>
              <span style={{ fontSize: "16px", width: 24, textAlign: "center" }}>{[<Medal size="1em" color="#fbbf24" />, <Medal size="1em" color="#94a3b8" />, <Medal size="1em" color="#b45309" />, <span style={{ fontWeight: 800 }}>4</span>, <span style={{ fontWeight: 800 }}>5</span>][i]}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#1e293b", fontSize: "13px", fontWeight: 600 }}>{m.name}</div>
                <div style={{ color: "#475569", fontSize: "11px" }}>{m.category}</div>
              </div>
              <div style={{ color: "#6366f1", fontSize: "13px", fontWeight: 700 }}>{m.referralsGiven} refs</div>
            </div>
          ))}
        </div>
      </div>

      {/* Region Drill-Down Table */}
      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: 0 }}>️ Region Performance</h3>
          <button style={{ padding: "8px 16px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "8px", color: "#64748b", fontSize: "12px", cursor: "pointer" }}>
            Export CSV
          </button>
        </div>
        <Table
          columns={[
            { key: "name", label: "Region" },
            { key: "chapters", label: "Chapters" },
            { key: "members", label: "Members", render: v => fmt(v) },
            { key: "referrals", label: "Referrals", render: v => fmt(v) },
            { key: "closedBusiness", label: "Closed Business", render: v => fmtCurrency(v) },
            { key: "attendance", label: "Attendance %", render: v => <Badge color={v >= 70 ? "green" : "yellow"}>{v}%</Badge> },
            { key: "status", label: "Status", render: v => <Badge color={v === "Active" ? "green" : "gray"}>{v}</Badge> },
          ]}
          data={store.regions}
          onRowClick={r => setExpandedRegion(expandedRegion?.id === r.id ? null : r)}
        />
        {expandedRegion && (
          <div style={{ marginTop: "16px", background: "#f1f5f9", borderRadius: "10px", padding: "16px" }}>
            <h4 style={{ color: "#0f172a", fontSize: "13px", fontWeight: 700, margin: "0 0 12px" }}> {expandedRegion.name} — Chapter Breakdown</h4>
            <Table
              columns={[
                { key: "name", label: "Chapter" },
                { key: "members", label: "Members" },
                { key: "referrals", label: "Referrals" },
                { key: "closedBusiness", label: "Closed Business", render: v => fmtCurrency(v) },
                { key: "attendance", label: "Attendance %", render: v => <Badge color={v >= 70 ? "green" : "yellow"}>{v}%</Badge> },
              ]}
              data={store.chapters.filter(c => c.regionId === expandedRegion.id)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function RegionManagement() {
  const { store } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [regions, setRegions] = useSharedState("regions");
  const [form, setForm] = useState({ name: "", status: "Active" });

  const save = () => {
    if (editItem) {
      setRegions(regions.map(r => r.id === editItem.id ? { ...r, ...form } : r));
    } else {
      setRegions([...regions, { id: Date.now(), chapters: 0, members: 0, referrals: 0, closedBusiness: 0, attendance: 0, ...form }]);
    }
    setShowModal(false); setEditItem(null); setForm({ name: "", status: "Active" });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Region Management</h1>
          <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Manage all organizational regions</p>
        </div>
        <button onClick={() => { setEditItem(null); setForm({ name: "", status: "Active" }); setShowModal(true); }} style={{
          padding: "10px 20px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          border: "none", borderRadius: "10px", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer",
        }}>+ Add Region</button>
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <Table
          columns={[
            { key: "name", label: "Region Name" },
            { key: "chapters", label: "Chapters" },
            { key: "members", label: "Members", render: v => fmt(v) },
            { key: "status", label: "Status", render: v => <Badge color={v === "Active" ? "green" : "gray"}>{v}</Badge> },
            {
              key: "id", label: "Actions", render: (_, row) => (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={e => { e.stopPropagation(); setEditItem(row); setForm({ name: row.name, status: row.status }); setShowModal(true); }}
                    style={{ padding: "4px 12px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "6px", color: "#64748b", fontSize: "11px", cursor: "pointer" }}>Edit</button>
                  <button onClick={e => { e.stopPropagation(); setRegions(regions.filter(r => r.id !== row.id)); }}
                    style={{ padding: "4px 12px", background: "#450a0a22", border: "1px solid #7f1d1d", borderRadius: "6px", color: "#ef4444", fontSize: "11px", cursor: "pointer" }}>Delete</button>
                </div>
              )
            },
          ]}
          data={regions}
        />
      </div>
      {showModal && (
        <Modal title={editItem ? "Edit Region" : "Add Region"} onClose={() => setShowModal(false)}>
          <FormField label="Region Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Enter region name" />
          <FormField label="Status" type="select" value={form.status} onChange={v => setForm({ ...form, status: v })} options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }]} />
          <button onClick={save} style={{ width: "100%", padding: "12px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
            {editItem ? "Save Changes" : "Create Region"}
          </button>
        </Modal>
      )}
    </div>
  );
}

function ChapterManagement({ isSuperAdmin }) {
  const { store } = useData();
  const [chapters, setChapters] = useSharedState("chapters");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({
    name: "", regionId: 1, status: "Active",
    city: "", meetingDay: "Monday", meetingTime: "07:00 AM", feeCategory: "Standard", assignedAdmin: ""
  });

  const MY_REGION_ID = 1;
  const displayedChapters = isSuperAdmin ? chapters : chapters.filter(c => c.regionId === MY_REGION_ID);

  const save = () => {
    if (editItem) {
      setChapters(chapters.map(c => c.id === editItem.id ? { ...c, ...form, regionId: parseInt(form.regionId) } : c));
    } else {
      setChapters([...chapters, { id: Date.now(), members: 0, referrals: 0, closedBusiness: 0, attendance: 0, visitors: 0, ...form, regionId: parseInt(form.regionId) }]);
    }
    setShowModal(false); setEditItem(null);
  };

  const openModal = (item = null) => {
    if (item) {
      setEditItem(item);
      setForm({
        name: item.name || "",
        regionId: item.regionId || MY_REGION_ID,
        status: item.status || "Active",
        city: item.city || "",
        meetingDay: item.meetingDay || "Monday",
        meetingTime: item.meetingTime || "07:00 AM",
        feeCategory: item.feeCategory || "Standard",
        assignedAdmin: item.assignedAdmin || ""
      });
    } else {
      setEditItem(null);
      setForm({
        name: "",
        regionId: isSuperAdmin ? 1 : MY_REGION_ID,
        status: "Active",
        city: "",
        meetingDay: "Monday",
        meetingTime: "07:00 AM",
        feeCategory: "Standard",
        assignedAdmin: ""
      });
    }
    setShowModal(true);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Chapter Management</h1>
          <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>{isSuperAdmin ? "All chapters across all regions" : "Chapters in your region"}</p>
        </div>
        <button onClick={() => openModal()} style={{
          padding: "10px 20px", background: "#0f172a",
          border: "none", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer"
        }}>+ Add Chapter</button>
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", padding: "0" }}>
        <Table
          columns={[
            { key: "name", label: "Chapter Name" },
            { key: "city", label: "City", render: v => v || "—" },
            { key: "regionId", label: "Region", render: v => store.regions.find(r => r.id === v)?.name || "—" },
            { key: "assignedAdmin", label: "Chapter Admin", render: v => v || "—" },
            { key: "members", label: "Members" },
            { key: "status", label: "Status", render: v => <Badge color={v === "Active" ? "green" : "gray"}>{v}</Badge> },
            {
              key: "id", label: "Actions", render: (_, row) => (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={e => { e.stopPropagation(); openModal(row); }}
                    style={{ padding: "4px 12px", background: "#f8fafc", border: "1px solid #cbd5e1", color: "#475569", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>
                    Edit
                  </button>
                  <button onClick={e => { e.stopPropagation(); setChapters(chapters.map(c => c.id === row.id ? { ...c, status: c.status === "Active" ? "Inactive" : "Active" } : c)); }}
                    style={{ padding: "4px 12px", background: row.status === "Active" ? "#fff1f2" : "#ecfdf5", border: `1px solid ${row.status === "Active" ? "#fda4af" : "#6ee7b7"}`, color: row.status === "Active" ? "#e11d48" : "#059669", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>
                    {row.status === "Active" ? "Deactivate" : "Activate"}
                  </button>
                </div>
              )
            },
          ]}
          data={displayedChapters}
        />
      </div>
      {showModal && (
        <Modal title={editItem ? "Edit Chapter Details" : "Create New Chapter"} onClose={() => setShowModal(false)}>
          <FormField label="Chapter Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Enter chapter name" />

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <FormField label="City" value={form.city} onChange={v => setForm({ ...form, city: v })} placeholder="e.g. Mumbai" />
            </div>
            {isSuperAdmin && (
              <div style={{ flex: 1 }}>
                <FormField label="Assign Region" type="select" value={form.regionId} onChange={v => setForm({ ...form, regionId: v })}
                  options={store.regions.map(r => ({ value: r.id, label: r.name }))} />
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <FormField label="Meeting Day" type="select" value={form.meetingDay} onChange={v => setForm({ ...form, meetingDay: v })}
                options={["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(d => ({ value: d, label: d }))} />
            </div>
            <div style={{ flex: 1 }}>
              <FormField label="Meeting Time" value={form.meetingTime} onChange={v => setForm({ ...form, meetingTime: v })} placeholder="e.g. 07:00 AM" />
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ flex: 1 }}>
              <FormField label="Fee Category" type="select" value={form.feeCategory} onChange={v => setForm({ ...form, feeCategory: v })}
                options={[{ value: "Standard", label: "Standard" }, { value: "Premium", label: "Premium" }, { value: "Corporate", label: "Corporate" }]} />
            </div>
            <div style={{ flex: 1 }}>
              <FormField label="Assign Chapter Admin" value={form.assignedAdmin} onChange={v => setForm({ ...form, assignedAdmin: v })} placeholder="Admin Email or ID" />
            </div>
          </div>

          <FormField label="Status" type="select" value={form.status} onChange={v => setForm({ ...form, status: v })}
            options={[{ value: "Active", label: "Active" }, { value: "Inactive", label: "Inactive" }]} />

          <button onClick={save} style={{ width: "100%", padding: "12px", background: "#0f172a", border: "none", color: "#fff", fontSize: "14px", fontWeight: 600, cursor: "pointer", marginTop: "12px" }}>
            {editItem ? "Save Changes" : "Create Chapter Record"}
          </button>
        </Modal>
      )}
    </div>
  );
}

function GlobalReports() {
  const { store } = useData();
  const [activeTab, setActiveTab] = useState("referrals");
  const tabs = [
    { key: "referrals", label: <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Handshake size="1em" /> Referral Leaderboard</span> },
    { key: "financial", label: <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Banknote size="1em" /> Financial Summary</span> },
    { key: "attendance", label: <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Calendar size="1em" /> Attendance Summary</span> },
  ];

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Global Reports</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Organization-wide performance analytics</p>
      </div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {tabs.map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
            padding: "10px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 600,
            background: activeTab === t.key ? "#6366f1" : "#f1f5f9",
            color: activeTab === t.key ? "#fff" : "#64748b",
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        {activeTab === "referrals" && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
              <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: 0 }}>Top Members by Referrals</h3>
              <button style={{ padding: "6px 14px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "6px", color: "#64748b", fontSize: "11px", cursor: "pointer" }}><Download size="1em" style={{ marginRight: 4 }} /> Export PDF</button>
            </div>
            <Table
              columns={[
                { key: "name", label: "Member" },
                { key: "category", label: "Category" },
                { key: "referralsGiven", label: "Refs Given" },
                { key: "referralsReceived", label: "Refs Received" },
                { key: "closedBusiness", label: "Closed Value", render: v => `₹${fmt(v)}` },
                { key: "oneToOne", label: "1-on-1s" },
              ]}
              data={store.members.sort((a, b) => b.referralsGiven - a.referralsGiven)}
            />
          </>
        )}
        {activeTab === "financial" && (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "20px" }}>
              <KPICard icon=<Banknote size="1em" /> label="Total Revenue" value="₹42.8L" sub="Current year" color="#10b981" />
              <KPICard icon={<AlertTriangle size="1em" />} label="Overdue" value="₹3.6L" sub="Pending collection" color="#ef4444" />
              <KPICard icon={<RefreshCw size="1em" />} label="Renewal Rate" value="87.4%" sub="Last 30 days" color="#f59e0b" />
            </div>
            <Table
              columns={[
                { key: "name", label: "Region" },
                { key: "members", label: "Members" },
                { key: "closedBusiness", label: "Business Value", render: v => fmtCurrency(v) },
                { key: "attendance", label: "Revenue Score", render: v => <Badge color={v >= 70 ? "green" : "yellow"}>{v}%</Badge> },
              ]}
              data={store.regions}
            />
          </>
        )}
        {activeTab === "attendance" && (
          <>
            <div style={{ marginBottom: "20px" }}>
              <BarChart data={store.regions.map(r => ({ label: r.name.split(" ")[0], value: r.attendance }))} color="#3b82f6" />
            </div>
            <Table
              columns={[
                { key: "name", label: "Region" },
                { key: "chapters", label: "Chapters" },
                { key: "members", label: "Members" },
                { key: "attendance", label: "Avg Attendance %", render: v => <Badge color={v >= 70 ? "green" : "yellow"}>{v}%</Badge> },
              ]}
              data={store.regions}
            />
          </>
        )}
      </div>
    </div>
  );
}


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

// ============================================================
// REGION ADMIN SCREENS
// ============================================================
function RegionAdminDashboard({ onNav }) {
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
        <KPICard icon={<IdCard size="1em" />} label="Visitor Conversion" value={`${avgConversion}%`} sub="Avg. across all chapters" color="#0f172a" />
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
            { key: "actions", label: "Analytics", render: () => <button onClick={() => onNav("members")} style={{background:"transparent", border:"none", color:"#0f172a", fontSize:"11px", fontWeight:"600", cursor:"pointer", textDecoration:"underline"}}>View Detail</button> }
          ]}
          data={myChapters}
        />
      </div>
    </div>
  );
}

// ============================================================
// CHAPTER ADMIN SCREENS
// ============================================================
function ChapterAdminDashboard({ themeColor }) {
  const { store } = useData();
  const accent = themeColor;
  const pendingVisitors = store.visitors.filter(v => v.status === "Pending").length;
  const pendingPayments = store.payments.filter(p => p.status === "Pending").length;
  const upcomingEvents = store.events.filter(e => e.status === "Upcoming").length;

  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Alpha Chapter Dashboard</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Chapter operations and member management</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "28px" }}>
        <KPICard icon=<Users size="1em" /> label="Total Members" value="45" color={accent} trend={2.1} />
        <KPICard icon=<IdCard size="1em" /> label="Pending Visitors" value={pendingVisitors} sub="Awaiting approval" color="#f59e0b" />
        <KPICard icon={<CreditCard size="1em" />} label="Pending Payments" value={pendingPayments} sub="Awaiting approval" color="#ef4444" />
        <KPICard icon={<Handshake size="1em" />} label="Total Referrals" value="78" color="#06b6d4" trend={5.3} />
        <KPICard icon={<MessageCircle size="1em" />} label="1-on-1 Count" value="38" color="#10b981" />
        <KPICard icon=<Calendar size="1em" /> label="Attendance %" value="76%" color="#8b5cf6" trend={1.8} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: "0 0 16px" }}> Pending Actions</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {pendingVisitors > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "#422006aa", borderRadius: "10px", border: "1px solid #92400e" }}>
                <span style={{ fontSize: "20px" }}><IdCard size="1em" /></span>
                <div><div style={{ color: "#f59e0b", fontSize: "13px", fontWeight: 600 }}>{pendingVisitors} Visitor Requests</div><div style={{ color: "#475569", fontSize: "11px" }}>Awaiting membership conversion approval</div></div>
              </div>
            )}
            {pendingPayments > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "#450a0a22", borderRadius: "10px", border: "1px solid #7f1d1d" }}>
                <span style={{ fontSize: "20px" }}><CreditCard size="1em" /></span>
                <div><div style={{ color: "#ef4444", fontSize: "13px", fontWeight: 600 }}>{pendingPayments} Payment Approvals</div><div style={{ color: "#475569", fontSize: "11px" }}>Member payment submissions pending review</div></div>
              </div>
            )}
            {upcomingEvents > 0 && (
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px", background: "#93c5fd44", borderRadius: "10px", border: "1px solid #1e40af" }}>
                <span style={{ fontSize: "20px" }}><Calendar size="1em" /></span>
                <div><div style={{ color: "#3b82f6", fontSize: "13px", fontWeight: 600 }}>{upcomingEvents} Upcoming Events</div><div style={{ color: "#475569", fontSize: "11px" }}>Upcoming events require attendance management</div></div>
              </div>
            )}
          </div>
        </div>
        <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "14px", fontWeight: 700, margin: "0 0 16px" }}> Referral Leaderboard</h3>
          {store.members.sort((a, b) => b.referralsGiven - a.referralsGiven).slice(0, 5).map((m, i) => (
            <div key={m.id} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 0", borderBottom: i < 4 ? "1px solid #1e293b" : "none" }}>
              <span style={{ fontSize: "14px", width: 20, textAlign: "center" }}>{[<Medal size="1em" color="#fbbf24" />, <Medal size="1em" color="#94a3b8" />, <Medal size="1em" color="#b45309" />, <span style={{ fontWeight: 800 }}>4</span>, <span style={{ fontWeight: 800 }}>5</span>][i]}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: "#1e293b", fontSize: "12px", fontWeight: 600 }}>{m.name}</div>
                {m.designation && <span style={{ fontSize: "10px", color: accent, fontWeight: 600 }}>{m.designation}</span>}
              </div>
              <div style={{ color: accent, fontSize: "12px", fontWeight: 700 }}>{m.referralsGiven} refs</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MemberManagement({ themeColor }) {
  const { store } = useData();
  const accent = themeColor;
  const [members, setMembers] = useSharedState("members");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", category: "", designation: "" });
  const [search, setSearch] = useState("");

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.category.toLowerCase().includes(search.toLowerCase())
  );

  const save = () => {
    if (editItem) {
      setMembers(members.map(m => m.id === editItem.id ? { ...m, ...form, designation: form.designation || null } : m));
    } else {
      setMembers([...members, { id: Date.now(), chapterId: 1, referralsGiven: 0, referralsReceived: 0, closedBusiness: 0, oneToOne: 0, status: "Active", joinDate: new Date().toISOString().split("T")[0], membershipExpiry: "2027-01-01", ...form, designation: form.designation || null }]);
    }
    setShowModal(false); setEditItem(null);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Member Management</h1>
          <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Manage chapter members and designations</p>
        </div>
        <button onClick={() => { setEditItem(null); setForm({ name: "", phone: "", email: "", category: "", designation: "" }); setShowModal(true); }} style={{
          padding: "10px 20px", background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
          border: "none", borderRadius: "10px", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer",
        }}>+ Add Member</button>
      </div>

      <div style={{ marginBottom: "16px" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search members by name or category..."
          style={{ width: "100%", background: "#ffffff", border: "1px solid #1e293b", borderRadius: "10px", padding: "12px 16px", color: "#0f172a", fontSize: "13px", outline: "none", boxSizing: "border-box" }} />
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <Table
          columns={[
            { key: "name", label: "Name" },
            { key: "phone", label: "Phone" },
            { key: "category", label: "Category" },
            { key: "designation", label: "Designation", render: v => v ? <Badge color="blue">{v}</Badge> : <span style={{ color: "#e2e8f0" }}>—</span> },
            { key: "referralsGiven", label: "Refs" },
            { key: "status", label: "Status", render: v => <Badge color={v === "Active" ? "green" : "gray"}>{v}</Badge> },
            {
              key: "id", label: "Actions", render: (_, row) => (
                <div style={{ display: "flex", gap: "6px" }}>
                  <button onClick={e => { e.stopPropagation(); setEditItem(row); setForm({ name: row.name, phone: row.phone, email: row.email, category: row.category, designation: row.designation || "" }); setShowModal(true); }}
                    style={{ padding: "4px 10px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "6px", color: "#64748b", fontSize: "11px", cursor: "pointer" }}>Edit</button>
                  <button onClick={e => { e.stopPropagation(); setMembers(members.map(m => m.id === row.id ? { ...m, status: m.status === "Active" ? "Inactive" : "Active" } : m)); }}
                    style={{ padding: "4px 10px", background: "#422006aa", border: "1px solid #92400e", borderRadius: "6px", color: "#f59e0b", fontSize: "11px", cursor: "pointer" }}>
                    {row.status === "Active" ? "Deactivate" : "Activate"}
                  </button>
                </div>
              )
            },
          ]}
          data={filtered}
        />
      </div>

      {showModal && (
        <Modal title={editItem ? "Edit Member" : "Add Member"} onClose={() => setShowModal(false)}>
          <FormField label="Full Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Enter member name" />
          <FormField label="Phone Number" value={form.phone} onChange={v => setForm({ ...form, phone: v })} placeholder="Enter 10-digit mobile number" />
          <FormField label="Email Address" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} placeholder="Enter email address" />
          <FormField label="Business Category" value={form.category} onChange={v => setForm({ ...form, category: v })} placeholder="e.g. Real Estate, Finance" />
          <FormField label="Designation (Optional)" type="select" value={form.designation} onChange={v => setForm({ ...form, designation: v })}
            options={[{ value: "", label: "None" }, { value: "VP", label: "Vice President" }, { value: "Secretary/Treasurer", label: "Secretary/Treasurer" }, { value: "Attendance Coordinator", label: "Attendance Coordinator" }]} />
          <button onClick={save} style={{ width: "100%", padding: "12px", background: `linear-gradient(135deg, ${accent}, ${accent}bb)`, border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
            {editItem ? "Save Changes" : "Add Member"}
          </button>
        </Modal>
      )}
    </div>
  );
}

function VisitorManagement({ themeColor }) {
  const { store } = useData();
  const accent = themeColor;
  const [visitors, setVisitors] = useSharedState("visitors");

  const approve = (id) => setVisitors(visitors.map(v => v.id === id ? { ...v, status: "Approved" } : v));
  const reject = (id) => setVisitors(visitors.map(v => v.id === id ? { ...v, status: "Rejected" } : v));

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Visitor Management</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Review and convert visitors to chapter members</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
        <KPICard icon={<Hourglass size="1em" />} label="Pending" value={visitors.filter(v => v.status === "Pending").length} color="#f59e0b" />
        <KPICard icon={<CheckCircle size="1em" />} label="Approved" value={visitors.filter(v => v.status === "Approved").length} color="#22c55e" />
        <KPICard icon={<XCircle size="1em" />} label="Rejected" value={visitors.filter(v => v.status === "Rejected").length} color="#ef4444" />
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <Table
          columns={[
            { key: "name", label: "Visitor Name" },
            { key: "phone", label: "Contact" },
            { key: "category", label: "Category" },
            { key: "referredBy", label: "Referred By" },
            { key: "visitDate", label: "Visit Date" },
            { key: "status", label: "Status", render: v => <Badge color={v === "Approved" ? "green" : v === "Rejected" ? "red" : "yellow"}>{v}</Badge> },
            {
              key: "id", label: "Actions", render: (_, row) => row.status === "Pending" ? (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => approve(row.id)} style={{ padding: "5px 12px", background: "#14532d22", border: "1px solid #166534", borderRadius: "6px", color: "#22c55e", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}><Check size="1em" style={{ marginRight: 4 }} /> Approve</button>
                  <button onClick={() => reject(row.id)} style={{ padding: "5px 12px", background: "#450a0a22", border: "1px solid #7f1d1d", borderRadius: "6px", color: "#ef4444", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}><X size="1em" style={{ marginRight: 4 }} /> Reject</button>
                </div>
              ) : <span style={{ color: "#475569", fontSize: "12px" }}>—</span>
            },
          ]}
          data={visitors}
        />
      </div>
    </div>
  );
}

function EventManagement({ themeColor }) {
  const { store } = useData();
  const accent = themeColor;
  const [events, setEvents] = useSharedState("events");
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [showAttendance, setShowAttendance] = useState(null);
  const [form, setForm] = useState({ name: "", date: "", time: "", venue: "" });

  const save = () => {
    if (editItem) {
      setEvents(events.map(e => e.id === editItem.id ? { ...e, ...form } : e));
    } else {
      setEvents([...events, { id: Date.now(), chapterId: 1, registered: 0, attended: 0, total: 45, status: "Upcoming", ...form }]);
    }
    setShowModal(false); setEditItem(null);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Event Management</h1>
          <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Create and manage chapter events</p>
        </div>
        <button onClick={() => { setEditItem(null); setForm({ name: "", date: "", time: "", venue: "" }); setShowModal(true); }} style={{
          padding: "10px 20px", background: `linear-gradient(135deg, ${accent}, ${accent}bb)`,
          border: "none", borderRadius: "10px", color: "#fff", fontSize: "13px", fontWeight: 700, cursor: "pointer",
        }}>+ Create Event</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {events.map(event => (
          <div key={event.id} style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <h3 style={{ color: "#0f172a", fontSize: "15px", fontWeight: 700, margin: 0 }}>{event.name}</h3>
                  <Badge color={event.status === "Upcoming" ? "blue" : "green"}>{event.status}</Badge>
                </div>
                <div style={{ color: "#475569", fontSize: "12px" }}><span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Calendar size="1em" /> {event.date}</span> &nbsp; <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><Clock size="1em" /> {event.time}</span> &nbsp; <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><MapPin size="1em" /> {event.venue}</span></div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button onClick={() => { setEditItem(event); setForm({ name: event.name, date: event.date, time: event.time, venue: event.venue }); setShowModal(true); }}
                  style={{ padding: "6px 14px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "8px", color: "#64748b", fontSize: "12px", cursor: "pointer" }}>Edit</button>
                {event.status === "Upcoming" && (
                  <button onClick={() => setShowAttendance(event)}
                    style={{ padding: "6px 14px", background: `${accent}22`, border: `1px solid ${accent}66`, borderRadius: "8px", color: accent, fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>Mark Attendance</button>
                )}
              </div>
            </div>
            <div style={{ marginTop: "14px", display: "flex", gap: "20px" }}>
              <div style={{ flex: 1, background: "#f1f5f9", borderRadius: "8px", padding: "10px 14px" }}>
                <div style={{ color: "#475569", fontSize: "11px", marginBottom: "4px" }}>REGISTERED</div>
                <div style={{ color: "#0f172a", fontSize: "18px", fontWeight: 700 }}>{event.registered}<span style={{ color: "#475569", fontSize: "12px" }}>/{event.total}</span></div>
              </div>
              {event.status === "Completed" && (
                <div style={{ flex: 1, background: "#f1f5f9", borderRadius: "8px", padding: "10px 14px" }}>
                  <div style={{ color: "#475569", fontSize: "11px", marginBottom: "4px" }}>ATTENDED</div>
                  <div style={{ color: "#22c55e", fontSize: "18px", fontWeight: 700 }}>{event.attended}<span style={{ color: "#475569", fontSize: "12px" }}>/{event.registered}</span></div>
                </div>
              )}
              <div style={{ flex: 1, background: "#f1f5f9", borderRadius: "8px", padding: "10px 14px" }}>
                <div style={{ color: "#475569", fontSize: "11px", marginBottom: "4px" }}>ATTENDANCE %</div>
                <div style={{ color: accent, fontSize: "18px", fontWeight: 700 }}>
                  {event.status === "Completed" ? `${Math.round((event.attended / event.registered) * 100)}%` : "—"}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal title={editItem ? "Edit Event" : "Create Event"} onClose={() => setShowModal(false)}>
          <FormField label="Event Name" value={form.name} onChange={v => setForm({ ...form, name: v })} placeholder="Enter event name" />
          <FormField label="Date" type="date" value={form.date} onChange={v => setForm({ ...form, date: v })} />
          <FormField label="Time" type="time" value={form.time} onChange={v => setForm({ ...form, time: v })} />
          <FormField label="Venue" value={form.venue} onChange={v => setForm({ ...form, venue: v })} placeholder="Enter venue details" />
          <button onClick={save} style={{ width: "100%", padding: "12px", background: `linear-gradient(135deg, ${accent}, ${accent}bb)`, border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}>
            {editItem ? "Save Changes" : "Create Event"}
          </button>
        </Modal>
      )}

      {showAttendance && (
        <Modal title={`Mark Attendance — ${showAttendance.name}`} onClose={() => setShowAttendance(null)}>
          <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "16px" }}>Mark attendance for registered members</p>
          {store.members.filter(m => m.status === "Active").slice(0, 6).map((m, i) => {
            const [checked, setChecked] = useState(i < 4);
            return (
              <div key={m.id} onClick={() => setChecked(!checked)} style={{
                display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px",
                borderRadius: "8px", cursor: "pointer", marginBottom: "6px",
                background: checked ? `${accent}15` : "#f1f5f9",
                border: `1px solid ${checked ? accent : "#e2e8f0"}`,
              }}>
                <div style={{ width: 18, height: 18, borderRadius: "4px", border: `2px solid ${checked ? accent : "#e2e8f0"}`, background: checked ? accent : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px" }}>
                  {checked && <Check size="1em" />}
                </div>
                <div style={{ color: "#1e293b", fontSize: "13px", fontWeight: 500 }}>{m.name}</div>
                <div style={{ color: "#475569", fontSize: "11px", marginLeft: "auto" }}>{m.category}</div>
              </div>
            );
          })}
          <button onClick={() => { setShowAttendance(null); }} style={{ width: "100%", padding: "12px", background: `linear-gradient(135deg, ${accent}, ${accent}bb)`, border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer", marginTop: "12px" }}>
            Save Attendance
          </button>
        </Modal>
      )}
    </div>
  );
}

function FinanceModule({ themeColor }) {
  const { store } = useData();
  const accent = themeColor;
  const [payments, setPayments] = useSharedState("payments");
  const [activeTab, setActiveTab] = useState("all");

  const approve = id => setPayments(payments.map(p => p.id === id ? { ...p, status: "Approved" } : p));
  const reject = id => setPayments(payments.map(p => p.id === id ? { ...p, status: "Rejected" } : p));

  const filtered = activeTab === "all" ? payments : payments.filter(p => p.status.toLowerCase() === activeTab);

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Finance Module</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Manage invoices and payment approvals</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        <KPICard icon={<CheckCircle size="1em" />} label="Approved" value={`₹${fmt(payments.filter(p => p.status === "Approved").reduce((s, p) => s + p.amount, 0))}`} color="#22c55e" />
        <KPICard icon={<Hourglass size="1em" />} label="Pending" value={payments.filter(p => p.status === "Pending").length} color="#f59e0b" />
        <KPICard icon={<AlertTriangle size="1em" />} label="Overdue" value={payments.filter(p => p.status === "Overdue").length} color="#ef4444" />
        <KPICard icon=<Banknote size="1em" /> label="Total Collected" value={`₹${fmt(payments.filter(p => p.status === "Approved").reduce((s, p) => s + p.amount, 0))}`} color={accent} />
      </div>

      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          {["all", "pending", "approved", "overdue"].map(t => (
            <button key={t} onClick={() => setActiveTab(t)} style={{
              padding: "6px 14px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "12px", fontWeight: 600,
              background: activeTab === t ? accent : "#f1f5f9", color: activeTab === t ? "#fff" : "#475569",
              textTransform: "capitalize",
            }}>{t}</button>
          ))}
        </div>
        <Table
          columns={[
            { key: "memberName", label: "Member" },
            { key: "type", label: "Type" },
            { key: "amount", label: "Amount", render: v => `₹${fmt(v)}` },
            { key: "dueDate", label: "Due Date" },
            { key: "paidDate", label: "Paid Date", render: v => v || "—" },
            { key: "status", label: "Status", render: v => <Badge color={v === "Approved" ? "green" : v === "Overdue" ? "red" : "yellow"}>{v}</Badge> },
            {
              key: "id", label: "Actions", render: (_, row) => row.status === "Pending" ? (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => approve(row.id)} style={{ padding: "4px 10px", background: "#14532d22", border: "1px solid #166534", borderRadius: "6px", color: "#22c55e", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>Approve</button>
                  <button onClick={() => reject(row.id)} style={{ padding: "4px 10px", background: "#450a0a22", border: "1px solid #7f1d1d", borderRadius: "6px", color: "#ef4444", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>Reject</button>
                </div>
              ) : <button style={{ padding: "4px 10px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "6px", color: "#64748b", fontSize: "11px", cursor: "pointer" }}><FileText size="1em" style={{ marginRight: 4 }} /> Invoice</button>
            },
          ]}
          data={filtered}
        />
      </div>
    </div>
  );
}

function ChapterReports({ themeColor }) {
  const { store } = useData();
  const accent = themeColor;
  const [activeTab, setActiveTab] = useState("referrals");

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Chapter Reports</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Analytics and performance reports</p>
      </div>
      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        {[
          { key: "referrals", label: <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Handshake size="1em" /> Referral Leaderboard</span> },
          { key: "attendance", label: <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Calendar size="1em" /> Attendance Report</span> },
          { key: "onetoone", label: <span style={{ display: "flex", alignItems: "center", gap: 6 }}><MessageCircle size="1em" /> 1-on-1 Report</span> },
        ].map(t => (
          <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
            padding: "10px 16px", borderRadius: "8px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 600,
            background: activeTab === t.key ? accent : "#f1f5f9", color: activeTab === t.key ? "#fff" : "#64748b",
          }}>{t.label}</button>
        ))}
      </div>
      <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
          <button style={{ padding: "7px 16px", background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "8px", color: "#64748b", fontSize: "12px", cursor: "pointer" }}><Download size="1em" style={{ marginRight: 4 }} /> Export PDF</button>
        </div>
        {activeTab === "referrals" && (
          <Table
            columns={[
              { key: "name", label: "Member" },
              { key: "category", label: "Category" },
              { key: "referralsGiven", label: "Given" },
              { key: "referralsReceived", label: "Received" },
              { key: "closedBusiness", label: "Closed Value", render: v => `₹${fmt(v)}` },
            ]}
            data={store.members.sort((a, b) => b.referralsGiven - a.referralsGiven)}
          />
        )}
        {activeTab === "attendance" && (
          <Table
            columns={[
              { key: "name", label: "Event" },
              { key: "date", label: "Date" },
              { key: "registered", label: "Registered" },
              { key: "attended", label: "Attended" },
              { key: "status", label: "Status", render: v => <Badge color={v === "Upcoming" ? "blue" : "green"}>{v}</Badge> },
            ]}
            data={store.events}
          />
        )}
        {activeTab === "onetoone" && (
          <Table
            columns={[
              { key: "name", label: "Member" },
              { key: "category", label: "Category" },
              { key: "oneToOne", label: "1-on-1 Meetings" },
              { key: "referralsGiven", label: "Referrals Given" },
              { key: "status", label: "Status", render: v => <Badge color={v === "Active" ? "green" : "gray"}>{v}</Badge> },
            ]}
            data={store.members.sort((a, b) => b.oneToOne - a.oneToOne)}
          />
        )}
      </div>
    </div>
  );
}

function BrandingModule({ themeColor, onThemeChange }) {
  const { store } = useData();
  const [selected, setSelected] = useState(themeColor);
  const [saved, setSaved] = useState(false);

  const themes = [
    { color: "#ef4444", name: "Red", desc: "Bold & energetic" },
    { color: "#3b82f6", name: "Blue", desc: "Professional & trustworthy" },
    { color: "#eab308", name: "Yellow", desc: "Optimistic & vibrant" },
    { color: "#22c55e", name: "Green", desc: "Growth & harmony" },
  ];

  const save = () => {
    onThemeChange(selected);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ color: "#0f172a", fontSize: "22px", fontWeight: 800, margin: "0 0 4px" }}>Chapter Branding</h1>
        <p style={{ color: "#475569", fontSize: "13px", margin: 0 }}>Customize chapter visual identity for the mobile app</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "24px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "15px", fontWeight: 700, margin: "0 0 20px" }}> Select Theme Color</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
            {themes.map(t => (
              <div key={t.color} onClick={() => setSelected(t.color)}
                style={{
                  display: "flex", alignItems: "center", gap: "16px", padding: "16px",
                  borderRadius: "12px", cursor: "pointer",
                  border: `2px solid ${selected === t.color ? t.color : "#f1f5f9"}`,
                  background: selected === t.color ? `${t.color}15` : "#f1f5f9",
                  transition: "all 0.2s",
                }}>
                <div style={{ width: 40, height: 40, borderRadius: "10px", background: t.color, boxShadow: selected === t.color ? `0 0 20px ${t.color}66` : "none" }} />
                <div>
                  <div style={{ color: "#0f172a", fontSize: "14px", fontWeight: 600 }}>{t.name}</div>
                  <div style={{ color: "#475569", fontSize: "12px" }}>{t.desc}</div>
                </div>
                {selected === t.color && <span style={{ marginLeft: "auto", color: t.color, fontSize: "20px" }}><Check size="1em" /></span>}
              </div>
            ))}
          </div>
          <button onClick={save} style={{
            width: "100%", padding: "14px",
            background: `linear-gradient(135deg, ${selected}, ${selected}bb)`,
            border: "none", borderRadius: "10px", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer",
            transition: "opacity 0.2s",
          }}>
            {saved ? <span style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "center" }}><Check size="1em" /> Theme Saved!</span> : "Save Theme"}
          </button>
        </div>

        <div style={{ background: "#ffffff", border: "1px solid #1e293b", borderRadius: "14px", padding: "24px" }}>
          <h3 style={{ color: "#0f172a", fontSize: "15px", fontWeight: 700, margin: "0 0 20px" }}> Mobile App Preview</h3>
          <div style={{
            maxWidth: "200px", margin: "0 auto",
            background: "#f8fafc", borderRadius: "24px", padding: "24px 16px",
            border: "8px solid #f1f5f9", boxShadow: `0 20px 60px ${selected}33`,
          }}>
            {/* Mock mobile header */}
            <div style={{ background: selected, borderRadius: "12px", padding: "12px 14px", marginBottom: "12px" }}>
              <div style={{ color: "#fff", fontSize: "12px", fontWeight: 700 }}> NetConnect</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "10px" }}>Alpha Chapter</div>
            </div>
            {/* Nav bar mock */}
            <div style={{ display: "flex", gap: "4px", marginBottom: "12px" }}>
              {["Home", "Members", "Referrals"].map((n, i) => (
                <div key={n} style={{ flex: 1, padding: "6px 4px", background: i === 0 ? selected : "#f1f5f9", borderRadius: "6px", textAlign: "center", fontSize: "8px", color: i === 0 ? "#fff" : "#475569", fontWeight: 600 }}>{n}</div>
              ))}
            </div>
            {/* Content mock */}
            {["Member 1", "Member 2", "Member 3"].map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px", background: "#f1f5f9", borderRadius: "8px", marginBottom: "6px" }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: selected, opacity: 0.7 }} />
                <div>
                  <div style={{ color: "#1e293b", fontSize: "9px", fontWeight: 600 }}>{m}</div>
                  <div style={{ color: "#475569", fontSize: "8px" }}>Category</div>
                </div>
              </div>
            ))}
            {/* Bottom nav */}
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "12px", paddingTop: "10px", borderTop: "1px solid #1e293b" }}>
              {["", <Users size="1em" />, "", <Calendar size="1em" />].map((icon, i) => (
                <div key={i} style={{ fontSize: "14px", opacity: i === 0 ? 1 : 0.4 }}>{icon}</div>
              ))}
            </div>
          </div>
          <p style={{ color: "#475569", fontSize: "11px", textAlign: "center", marginTop: "12px" }}>Theme changes apply at next member session load</p>
        </div>
      </div>
    </div>
  );
}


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

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("super_admin");
  const [section, setSection] = useState("dashboard");
  const [themeColor, setThemeColor] = useState("#3b82f6");

  const handleLogin = (selectedRole) => {
    setRole(selectedRole);
    setSection("dashboard");
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setSection("dashboard");
  };

  if (!isLoggedIn) return <LoginScreen onLogin={handleLogin} />;

  const renderContent = () => {
    if (role === "super_admin") {
      if (section === "dashboard") return <SuperAdminDashboard />;
      if (section === "regions") return <RegionManagement />;
      if (section === "chapters") return <ChapterManagement isSuperAdmin={true} />;
      if (section === "reports") return <GlobalReports />;
    }
    if (role === "region_admin") {
      if (section === "dashboard") return <RegionAdminDashboard onNav={setSection} />;
      if (section === "chapters") return <ChapterManagement isSuperAdmin={false} />;
      if (section === "members") return <RegionMemberDirectory />;
      if (section === "reports") return <GlobalReports />;
    }
    if (role === "chapter_admin") {
      if (section === "dashboard") return <ChapterAdminDashboard themeColor={themeColor} />;
      if (section === "members") return <MemberManagement themeColor={themeColor} />;
      if (section === "visitors") return <VisitorManagement themeColor={themeColor} />;
      if (section === "events") return <EventManagement themeColor={themeColor} />;
      if (section === "finance") return <FinanceModule themeColor={themeColor} />;
      if (section === "reports") return <ChapterReports themeColor={themeColor} />;
      if (section === "branding") return <BrandingModule themeColor={themeColor} onThemeChange={setThemeColor} />;
    }
    return <div style={{ color: "#475569" }}>Section not found</div>;
  };

  return (
    <DataProvider>
      <div style={{ fontFamily: "'Inter', 'DM Sans', sans-serif", background: "#f8fafc", minHeight: "100vh", display: "flex" }}>
        <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #ffffff; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 3px; }
        input, select, textarea { font-family: 'Inter', sans-serif; }
        button { font-family: 'Inter', sans-serif; }
      `}</style>

        <Sidebar role={role} activeSection={section} onNav={setSection} onLogout={handleLogout} themeColor={role === "chapter_admin" ? themeColor : "#6366f1"} />

        <main style={{ marginLeft: "220px", flex: 1, padding: "32px", minHeight: "100vh" }}>
          {renderContent()}
        </main>
      </div>
    </DataProvider>
  );
}
