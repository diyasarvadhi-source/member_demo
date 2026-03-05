import React, { useState, useRef } from "react";
import {
  StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView,
  SafeAreaView, Dimensions, KeyboardAvoidingView, Platform, StatusBar
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Feather, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

// ─── Theme & Config ─────────────────────────────────────────────────────────
const THEME = {
  primary: "#1a56db", primaryDark: "#1e40af", primaryLight: "#eff6ff",
  accent: "#0ea5e9", success: "#10b981", warning: "#f59e0b", danger: "#ef4444",
  dark: "#0f172a", gray: "#64748b", lightGray: "#f1f5f9", border: "#e2e8f0",
  white: "#ffffff", text: "#1e293b", textMuted: "#94a3b8",
};

// ─── Mock Data ───────────────────────────────────────────────────────────────
const MOCK_USER = { name: "Rajesh Kumar", mobile: "+91 98765 43210", chapter: "Pune West Chapter", region: "Maharashtra Region", category: "Financial Services", memberSince: "Jan 2023", membershipStatus: "Active", avatar: "RK" };
const MOCK_STATS = { referralsGiven: 14, referralsReceived: 9, closedBusinessValue: "₹4.2L", oneToOneCount: 23, upcomingEvents: 3, membershipStatus: "Active" };
const MOCK_MEMBERS = [
  { id: 1, name: "Priya Sharma", category: "Real Estate", phone: "+91 98001 11111", region: "Pune West", avatar: "PS", status: "Active" },
  { id: 2, name: "Amit Patel", category: "IT Services", phone: "+91 98002 22222", region: "Mumbai Central", avatar: "AP", status: "Active" },
  { id: 3, name: "Sunita Desai", category: "Legal Services", phone: "+91 98003 33333", region: "Pune East", avatar: "SD", status: "Active" },
  { id: 4, name: "Vikram Singh", category: "Healthcare", phone: "+91 98004 44444", region: "Nashik", avatar: "VS", status: "Active" },
  { id: 5, name: "Meera Joshi", category: "Education", phone: "+91 98005 55555", region: "Pune West", avatar: "MJ", status: "Active" },
  { id: 6, name: "Ravi Kulkarni", category: "Manufacturing", phone: "+91 98006 66666", region: "Aurangabad", avatar: "RK", status: "Active" },
];
const MOCK_REFERRALS = [
  { id: 1, type: "Given", to: "Priya Sharma", category: "Real Estate", value: "₹85,000", status: "Closed", date: "15 Feb 2026" },
  { id: 2, type: "Received", from: "Amit Patel", category: "IT Services", value: "₹1,20,000", status: "In Progress", date: "10 Feb 2026" },
  { id: 3, type: "Given", to: "Sunita Desai", category: "Legal", value: "₹45,000", status: "Pending", date: "5 Feb 2026" },
  { id: 4, type: "Received", from: "Vikram Singh", category: "Healthcare", value: "₹60,000", status: "Closed", date: "28 Jan 2026" },
];
const MOCK_MEETINGS = [
  { id: 1, member: "Priya Sharma", date: "20 Feb 2026", notes: "Discussed potential collaboration on housing projects." },
  { id: 2, member: "Amit Patel", date: "12 Feb 2026", notes: "Explored IT solutions for my business." },
  { id: 3, member: "Ravi Kulkarni", date: "1 Feb 2026", notes: "Manufacturing requirements for packaging." },
];
const MOCK_EVENTS = [
  { id: 1, title: "Weekly Chapter Meeting", date: "28 Feb 2026", time: "7:30 AM", location: "Hotel Marriott, Pune", registered: true, spots: 45, total: 60 },
  { id: 2, title: "Regional Business Conclave", date: "5 Mar 2026", time: "10:00 AM", location: "Westin Hotel, Mumbai", registered: false, spots: 120, total: 200 },
  { id: 3, title: "Annual Gala Dinner", date: "20 Mar 2026", time: "7:00 PM", location: "JW Marriott, Pune", registered: false, spots: 80, total: 150 },
];
const MOCK_INVOICES = [
  { id: 1, title: "Annual Membership 2026", amount: "₹18,000", due: "31 Mar 2026", status: "Pending" },
  { id: 2, title: "Annual Membership 2025", amount: "₹15,000", due: "Paid", status: "Paid" },
  { id: 3, title: "Event Registration - Gala 2025", amount: "₹3,500", due: "Paid", status: "Paid" },
];
const MOCK_VISITORS = [
  { id: 1, name: "Nikhil Mehta", business: "Textile Export", phone: "+91 97001 11111", status: "Under Review", date: "22 Feb 2026" },
  { id: 2, name: "Pooja Agarwal", business: "Retail Chain", phone: "+91 97002 22222", status: "Approved", date: "10 Feb 2026" },
];

const statusColor = (s) => ({ Active: THEME.success, Closed: THEME.success, Paid: THEME.success, Approved: THEME.success, "In Progress": THEME.warning, "Under Review": THEME.warning, Pending: THEME.gray, Inactive: THEME.danger }[s] || THEME.gray);

// ─── Common Components ───────────────────────────────────────────────────────
const Avatar = ({ initials, size = 40, color = THEME.primary, style = {}, textStyle = {} }) => (
  <View style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: "center", justifyContent: "center" }, style]}>
    <Text style={[{ color: "#fff", fontSize: size * 0.35, fontWeight: "700" }, textStyle]}>{initials}</Text>
  </View>
);

const Badge = ({ label, color }) => (
  <View style={{ backgroundColor: color + "18", borderRadius: 20, paddingVertical: 3, paddingHorizontal: 10, alignSelf: "flex-start" }}>
    <Text style={{ color, fontSize: 11, fontWeight: "600" }}>{label}</Text>
  </View>
);

const Card = ({ children, style = {} }) => (
  <View style={[{ backgroundColor: THEME.white, borderRadius: 14, borderWidth: 1, borderColor: THEME.border, padding: 16, marginBottom: 12, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 }, style]}>
    {children}
  </View>
);

const Input = ({ label, value, onChange, placeholder, type = "text", keyboardType = "default", maxLength }) => {
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={{ fontSize: 12, fontWeight: "600", color: THEME.gray, marginBottom: 6 }}>{label}</Text> : null}
      <TextInput
        value={value} onChangeText={onChange} placeholder={placeholder} keyboardType={keyboardType}
        secureTextEntry={type === "password"} maxLength={maxLength}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width: "100%", paddingVertical: Platform.OS === 'ios' ? 14 : 11, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: focused ? THEME.primary : THEME.border, fontSize: 14, color: THEME.text, backgroundColor: THEME.white }}
      />
    </View>
  );
};

const Select = ({ label, value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={{ fontSize: 12, fontWeight: "600", color: THEME.gray, marginBottom: 6 }}>{label}</Text> : null}
      <TouchableOpacity onPress={() => setOpen(!open)} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", paddingVertical: Platform.OS === 'ios' ? 14 : 11, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: open ? THEME.primary : THEME.border, backgroundColor: THEME.white }}>
        <Text style={{ fontSize: 14, color: THEME.text }}>{value}</Text>
        <Icon name="arrow_right" size={18} color={THEME.textMuted} style={{ transform: [{ rotate: open ? "-90deg" : "90deg" }] }} />
      </TouchableOpacity>
      {open && (
        <View style={{ marginTop: 6, borderRadius: 10, borderWidth: 1, borderColor: THEME.border, backgroundColor: THEME.white, maxHeight: 200, overflow: "hidden" }}>
          <ScrollView nestedScrollEnabled={true}>
            {options.map((o, i) => (
              <TouchableOpacity key={o} onPress={() => { onChange(o); setOpen(false); }} style={{ paddingVertical: 12, paddingHorizontal: 14, borderBottomWidth: i < options.length - 1 ? 1 : 0, borderBottomColor: THEME.lightGray, backgroundColor: value === o ? THEME.primaryLight : THEME.white }}>
                <Text style={{ fontSize: 14, color: value === o ? THEME.primary : THEME.text, fontWeight: value === o ? "600" : "400" }}>{o}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const CustomDatePicker = ({ label, value, onChange }) => {
  const [open, setOpen] = useState(false);
  const currentMonth = 3, currentYear = 2026;
  const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth - 1, 1).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={{ fontSize: 12, fontWeight: "600", color: THEME.gray, marginBottom: 6 }}>{label}</Text> : null}
      <TouchableOpacity onPress={() => setOpen(!open)} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%", paddingVertical: Platform.OS === 'ios' ? 14 : 11, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: open ? THEME.primary : THEME.border, backgroundColor: THEME.white }}>
        <Text style={{ fontSize: 14, color: value ? THEME.text : THEME.textMuted }}>{value || "YYYY-MM-DD"}</Text>
        <Icon name="calendar" size={18} color={THEME.textMuted} />
      </TouchableOpacity>

      {open && (
        <View style={{ marginTop: 6, borderRadius: 10, borderWidth: 1, borderColor: THEME.border, backgroundColor: THEME.white, padding: 14, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <Text style={{ fontSize: 14, fontWeight: "700", color: THEME.dark }}>March 2026</Text>
            <TouchableOpacity onPress={() => setOpen(false)}><Icon name="plus" size={20} color={THEME.textMuted} style={{ transform: [{ rotate: "45deg" }] }} /></TouchableOpacity>
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
              <Text key={d} style={{ width: "14.28%", textAlign: "center", fontSize: 12, fontWeight: "600", color: THEME.gray, marginBottom: 8 }}>{d}</Text>
            ))}
            {blanks.map(b => <View key={`b-${b}`} style={{ width: "14.28%", aspectRatio: 1 }} />)}
            {days.map((d) => {
              const dateStr = `${currentYear}-${currentMonth.toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
              const isSelected = value === dateStr;
              return (
                <TouchableOpacity key={d} onPress={() => { onChange(dateStr); setOpen(false); }} style={{ width: "14.28%", aspectRatio: 1, alignItems: "center", justifyContent: "center" }}>
                  <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: isSelected ? THEME.primary : "transparent", alignItems: "center", justifyContent: "center" }}>
                    <Text style={{ fontSize: 13, color: isSelected ? "#fff" : THEME.text, fontWeight: isSelected ? "700" : "500" }}>{d}</Text>
                  </View>
                </TouchableOpacity>
              )
            })}
          </View>
        </View>
      )}
    </View>
  );
};

const Btn = ({ label, onClick, variant = "primary", style = {}, textStyle = {}, small = false }) => {
  const isOutline = variant === "outline";
  const bg = variant === "primary" ? THEME.primary : variant === "outline" ? "transparent" : variant === "ghost" ? THEME.lightGray : variant === "danger" ? THEME.danger : THEME.success;
  const textColor = variant === "primary" || variant === "danger" || variant === "success" ? "#fff" : variant === "outline" ? THEME.primary : THEME.text;
  return (
    <TouchableOpacity onPress={onClick} style={[{ backgroundColor: bg, borderRadius: 10, paddingVertical: small ? 7 : 14, paddingHorizontal: small ? 14 : 20, borderWidth: isOutline ? 1.5 : 0, borderColor: isOutline ? THEME.primary : "transparent", alignItems: "center", justifyContent: "center" }, style]}>
      <Text style={[{ color: textColor, fontSize: small ? 12 : 14, fontWeight: "600" }, textStyle]}>{label}</Text>
    </TouchableOpacity>
  );
};

const Divider = () => <View style={{ height: 1, backgroundColor: THEME.border, marginVertical: 8 }} />;

const SectionHeader = ({ title, action, onAction }) => (
  <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12, marginTop: 4 }}>
    <Text style={{ fontSize: 15, fontWeight: "700", color: THEME.dark }}>{title}</Text>
    {action && (
      <TouchableOpacity onPress={onAction}>
        <Text style={{ color: THEME.primary, fontSize: 13, fontWeight: "600" }}>{action}</Text>
      </TouchableOpacity>
    )}
  </View>
);

const Icon = ({ name, size = 22, color = THEME.gray, style = {} }) => {
  const map = {
    home: "home", users: "users", referral: "corner-down-right", calendar: "calendar",
    user: "user", phone: "phone", search: "search", arrow_right: "chevron-right",
    plus: "plus", check: "check", download: "download", briefcase: "briefcase",
    trending: "trending-up", meeting: "coffee", payment: "credit-card",
    visitor: "user-plus", logout: "log-out", bell: "bell", shield: "shield", filter: "filter"
  };
  if (name === "whatsapp") return <FontAwesome5 name="whatsapp" size={size} color={color} style={style} />;
  if (name === "linkedin") return <FontAwesome5 name="linkedin" size={size} color={color} style={style} />;
  return <Feather name={map[name] || "circle"} size={size} color={color} style={style} />;
};

// ─── Screens ──────────────────────────────────────────────────────────────────
const LoginScreen = ({ onLogin }) => {
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const otpRefs = useRef([]);

  const handleSendOTP = () => {
    if (phone.length < 10) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep("otp"); }, 1200);
  };
  const handleOTPInput = (val, idx) => {
    const newOtp = [...otp]; newOtp[idx] = val.slice(-1); setOtp(newOtp);
    if (val && idx < 5) otpRefs.current[idx + 1].focus();
  };
  const handleOTPKeyPress = (e, idx) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[idx] && idx > 0) otpRefs.current[idx - 1].focus();
  };
  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1, backgroundColor: THEME.white }}>
      <LinearGradient colors={[THEME.primary, THEME.primaryDark]} style={{ padding: 28, paddingTop: 80, paddingBottom: 40 }}>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
          <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
            <Icon name="shield" size={22} color="#fff" />
          </View>
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700", letterSpacing: 0.3 }}>NetConnect</Text>
        </View>
        <Text style={{ color: "rgba(255,255,255,0.9)", fontSize: 24, fontWeight: "700", lineHeight: 32 }}>{step === "phone" ? "Welcome Back" : "Verify OTP"}</Text>
        <Text style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, marginTop: 6 }}>{step === "phone" ? "Sign in to your member account" : `Code sent to +91 ${phone}`}</Text>
      </LinearGradient>

      <View style={{ padding: 24, flex: 1 }}>
        {step === "phone" ? (
          <>
            <View style={{ marginBottom: 24 }}>
              <Text style={{ fontSize: 12, fontWeight: "600", color: THEME.gray, marginBottom: 8 }}>MOBILE NUMBER</Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ paddingVertical: Platform.OS === 'ios' ? 14 : 11, paddingHorizontal: 14, borderWidth: 1.5, borderColor: THEME.border, borderRadius: 10, backgroundColor: THEME.lightGray, marginRight: 10 }}>
                  <Text style={{ fontSize: 14, color: THEME.text, fontWeight: "600" }}>+91</Text>
                </View>
                <TextInput value={phone} onChangeText={setPhone} placeholder="Enter 10-digit number" keyboardType="phone-pad" maxLength={10} style={{ flex: 1, paddingVertical: Platform.OS === 'ios' ? 14 : 11, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1.5, borderColor: THEME.border, fontSize: 14, color: THEME.text, backgroundColor: THEME.white }} />
              </View>
            </View>
            <Btn label={loading ? "Sending OTP..." : "Send OTP"} onClick={handleSendOTP} style={{ width: "100%" }} />
            <Text style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: THEME.textMuted }}>OTP will be sent via SMS / WhatsApp</Text>
          </>
        ) : (
          <>
            <View style={{ marginBottom: 28 }}>
              <Text style={{ fontSize: 12, fontWeight: "600", color: THEME.gray, marginBottom: 12 }}>ENTER 6-DIGIT OTP</Text>
              <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                {otp.map((digit, i) => (
                  <TextInput key={i} ref={el => otpRefs.current[i] = el} maxLength={1} value={digit} onChangeText={v => handleOTPInput(v, i)} onKeyPress={e => handleOTPKeyPress(e, i)} keyboardType="number-pad" style={{ width: "14%", height: 52, textAlign: "center", fontSize: 20, fontWeight: "700", borderWidth: 2, borderColor: digit ? THEME.primary : THEME.border, borderRadius: 10, color: THEME.dark, backgroundColor: digit ? THEME.primaryLight : THEME.white }} />
                ))}
              </View>
            </View>
            <Btn label={loading ? "Verifying..." : "Verify & Login"} onClick={handleVerify} style={{ width: "100%" }} />
            <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
              <TouchableOpacity onPress={() => setStep("phone")}>
                <Text style={{ color: THEME.primary, fontSize: 13, fontWeight: "600" }}>Change Number</Text>
              </TouchableOpacity>
              <Text style={{ color: THEME.textMuted, fontSize: 13, marginHorizontal: 8 }}>•</Text>
              <TouchableOpacity>
                <Text style={{ color: THEME.gray, fontSize: 13 }}>Resend OTP (30s)</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const DashboardScreen = ({ onNavigate }) => {
  const statCards = [
    { label: "Referrals Given", value: MOCK_STATS.referralsGiven, icon: "referral", color: "#2563eb" },
    { label: "Referrals Received", value: MOCK_STATS.referralsReceived, icon: "trending", color: "#7c3aed" },
    { label: "Business Closed", value: MOCK_STATS.closedBusinessValue, icon: "briefcase", color: "#059669" },
    { label: "One-to-One", value: MOCK_STATS.oneToOneCount, icon: "meeting", color: "#d97706" },
    { label: "Upcoming Events", value: MOCK_STATS.upcomingEvents, icon: "calendar", color: "#dc2626" },
    { label: "Membership", value: MOCK_STATS.membershipStatus, icon: "shield", color: "#0891b2" },
  ];
  return (
    <ScrollView style={{ flex: 1, backgroundColor: THEME.lightGray }} showsVerticalScrollIndicator={false}>
      <LinearGradient colors={[THEME.primary, THEME.primaryDark]} style={{ paddingHorizontal: 20, paddingTop: 40, paddingBottom: 28 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 13 }}>Good Morning 👋</Text>
          <TouchableOpacity style={{ backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 8, padding: 6 }}>
            <Icon name="bell" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Avatar initials={MOCK_USER.avatar} size={50} color="rgba(255,255,255,0.25)" style={{ borderWidth: 2, borderColor: "rgba(255,255,255,0.5)", marginRight: 14 }} />
          <View>
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>{MOCK_USER.name}</Text>
            <Text style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 2 }}>{MOCK_USER.chapter}</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={{ paddingHorizontal: 16, marginTop: -15 }}>
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 20 }}>
          {statCards.map(s => (
            <View key={s.label} style={{ width: "48%", backgroundColor: THEME.white, borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 2 }}>
              <View style={{ width: 34, height: 34, borderRadius: 9, backgroundColor: s.color + "14", alignItems: "center", justifyContent: "center", marginBottom: 8 }}>
                <Icon name={s.icon} size={16} color={s.color} />
              </View>
              <Text style={{ fontSize: 22, fontWeight: "800", color: THEME.dark }}>{s.value}</Text>
              <Text style={{ fontSize: 12, color: THEME.textMuted, marginTop: 2, fontWeight: "500" }}>{s.label}</Text>
            </View>
          ))}
        </View>

        <SectionHeader title="Quick Actions" />
        <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 20 }}>
          {[
            { label: "Log Referral", icon: "referral", screen: "referrals", color: "#2563eb" }, { label: "Log Meeting", icon: "meeting", screen: "meetings", color: "#7c3aed" },
            { label: "Register Event", icon: "calendar", screen: "events", color: "#dc2626" }, { label: "Add Visitor", icon: "visitor", screen: "visitors", color: "#059669" },
          ].map(a => (
            <TouchableOpacity key={a.label} onPress={() => onNavigate(a.screen)} style={{ width: "48%", backgroundColor: THEME.white, borderWidth: 1, borderColor: THEME.border, borderRadius: 12, padding: 12, marginBottom: 10, flexDirection: "row", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.05, elevation: 1 }}>
              <View style={{ width: 36, height: 36, borderRadius: 9, backgroundColor: a.color + "14", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
                <Icon name={a.icon} size={18} color={a.color} />
              </View>
              <Text style={{ flex: 1, fontSize: 13, fontWeight: "600", color: THEME.text }}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <SectionHeader title="Recent Referrals" action="View All" onAction={() => onNavigate("referrals")} />
        {MOCK_REFERRALS.slice(0, 3).map(r => (
          <Card key={r.id} style={{ padding: 12 }}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ width: 36, height: 36, borderRadius: 9, backgroundColor: r.type === "Given" ? "#2563eb14" : "#05966914", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
                  <Icon name="referral" size={16} color={r.type === "Given" ? "#2563eb" : "#059669"} />
                </View>
                <View>
                  <Text style={{ fontSize: 13, fontWeight: "600", color: THEME.dark }}>{r.type === "Given" ? `To: ${r.to}` : `From: ${r.from}`}</Text>
                  <Text style={{ fontSize: 12, color: THEME.textMuted }}>{r.category} • {r.date}</Text>
                </View>
              </View>
              <View style={{ alignItems: "flex-end" }}>
                <Text style={{ fontSize: 13, fontWeight: "700", color: THEME.dark, marginBottom: 4 }}>{r.value}</Text>
                <Badge label={r.status} color={statusColor(r.status)} />
              </View>
            </View>
          </Card>
        ))}
        <View style={{ height: 40 }} />
      </View>
    </ScrollView>
  );
};

const DirectoryScreen = () => {
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("Name");
  const filtered = MOCK_MEMBERS.filter(m => (!search) ? true : m.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ marginBottom: 14 }}>
        <Icon name="search" size={18} color={THEME.textMuted} style={{ position: "absolute", left: 14, top: 14, zIndex: 1 }} />
        <TextInput value={search} onChangeText={setSearch} placeholder="Search members..." style={{ width: "100%", paddingVertical: Platform.OS === 'ios' ? 14 : 11, paddingLeft: 40, paddingRight: 14, borderRadius: 10, borderWidth: 1.5, borderColor: THEME.border, fontSize: 14, backgroundColor: THEME.white }} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, marginBottom: 16 }}>
        {["Name", "Category", "Phone", "Region"].map(f => (
          <TouchableOpacity key={f} onPress={() => setFilterBy(f)} style={{ paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, backgroundColor: filterBy === f ? THEME.primary : THEME.lightGray, marginRight: 8, alignSelf: 'center' }}>
            <Text style={{ fontSize: 12, fontWeight: "600", color: filterBy === f ? "#fff" : THEME.gray }}>{f}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={{ fontSize: 12, color: THEME.textMuted, marginBottom: 10 }}>{filtered.length} members found</Text>
      <ScrollView showsVerticalScrollIndicator={false}>
        {filtered.map(m => (
          <TouchableOpacity key={m.id} style={{ backgroundColor: THEME.white, borderWidth: 1, borderColor: THEME.border, borderRadius: 12, padding: 12, marginBottom: 8, flexDirection: "row", alignItems: "center" }}>
            <Avatar initials={m.avatar} size={44} style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: "700", color: THEME.dark }}>{m.name}</Text>
              <Text style={{ fontSize: 12, color: THEME.textMuted, marginTop: 2 }}>{m.category} • {m.region}</Text>
            </View>
            <Icon name="arrow_right" size={18} color={THEME.textMuted} />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const ReferralScreen = () => {
  const [view, setView] = useState("list");
  const [type, setType] = useState("Given");
  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <View style={{ flexDirection: "row", marginBottom: 16, gap: 10 }}>
        <Btn label="Referral History" variant={view === "list" ? "primary" : "ghost"} onClick={() => setView("list")} small style={{ flex: 1 }} />
        <Btn label="Log Referral" variant={view === "add" ? "primary" : "ghost"} onClick={() => setView("add")} small style={{ flex: 1 }} />
      </View>
      {view === "list" ? (
        MOCK_REFERRALS.map(r => (
          <Card key={r.id}>
            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ width: 36, height: 36, borderRadius: 9, backgroundColor: r.type === "Given" ? "#2563eb14" : "#05966914", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
                  <Icon name="referral" size={16} color={r.type === "Given" ? "#2563eb" : "#059669"} />
                </View>
                <View>
                  <Text style={{ fontSize: 13, fontWeight: "700", color: THEME.dark }}>{r.type === "Given" ? `To: ${r.to}` : `From: ${r.from}`}</Text>
                  <Text style={{ fontSize: 12, color: THEME.textMuted }}>{r.category}</Text>
                </View>
              </View>
              <Badge label={r.type} color={r.type === "Given" ? "#2563eb" : "#059669"} />
            </View>
            <Divider />
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 8 }}>
              <View>
                <Text style={{ fontSize: 16, fontWeight: "800", color: THEME.dark }}>{r.value}</Text>
                <Text style={{ fontSize: 12, color: THEME.textMuted }}>{r.date}</Text>
              </View>
              <Badge label={r.status} color={statusColor(r.status)} />
            </View>
          </Card>
        ))
      ) : (
        <Card><Text style={{ fontSize: 15, fontWeight: "700", marginBottom: 16 }}>Log New Referral</Text><Btn label="Submit" onClick={() => setView("list")} /></Card>
      )}
    </ScrollView>
  );
};

const ProfileScreen = ({ onLogout, onNavigate }) => {
  const menuItems = [
    { label: "One-to-One Meetings", icon: "meeting", screen: "meetings" },
    { label: "Visitor Management", icon: "visitor", screen: "visitors" },
  ];
  return (
    <ScrollView style={{ flex: 1 }}>
      <LinearGradient colors={[THEME.primary, THEME.primaryDark]} style={{ padding: 32, alignItems: "center" }}>
        <Avatar initials={MOCK_USER.avatar} size={72} color="rgba(255,255,255,0.2)" style={{ borderWidth: 3, borderColor: "rgba(255,255,255,0.5)", marginBottom: 12 }} />
        <Text style={{ color: "#fff", fontSize: 20, fontWeight: "700" }}>{MOCK_USER.name}</Text>
        <Text style={{ color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 4 }}>{MOCK_USER.category}</Text>
        <View style={{ marginTop: 10 }}><Badge label={MOCK_USER.membershipStatus} color="#10b981" /></View>
      </LinearGradient>
      <View style={{ padding: 16 }}>
        <Card style={{ marginTop: -20, marginBottom: 16 }}>
          {[{ label: "Chapter", value: MOCK_USER.chapter }, { label: "Region", value: MOCK_USER.region }, { label: "Mobile", value: MOCK_USER.mobile }, { label: "Member Since", value: MOCK_USER.memberSince }].map((item, i) => (
            <View key={i}>
              {i > 0 && <Divider />}
              <View style={{ flexDirection: "row", justifyContent: "space-between", paddingVertical: 9 }}>
                <Text style={{ fontSize: 13, color: THEME.textMuted }}>{item.label}</Text>
                <Text style={{ fontSize: 13, fontWeight: "600", color: THEME.dark, textAlign: "right", maxWidth: "60%" }}>{item.value}</Text>
              </View>
            </View>
          ))}
        </Card>
        <View style={{ marginBottom: 16 }}>
          {menuItems.map(item => (
            <TouchableOpacity key={item.label} onPress={() => onNavigate(item.screen)} style={{ backgroundColor: THEME.white, borderWidth: 1, borderColor: THEME.border, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 16, marginBottom: 8, flexDirection: "row", alignItems: "center" }}>
              <View style={{ width: 36, height: 36, borderRadius: 9, backgroundColor: THEME.primaryLight, alignItems: "center", justifyContent: "center", marginRight: 12 }}>
                <Icon name={item.icon} size={18} color={THEME.primary} />
              </View>
              <Text style={{ flex: 1, fontSize: 14, fontWeight: "600", color: THEME.text }}>{item.label}</Text>
              <Icon name="arrow_right" size={18} color={THEME.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
        <Btn label="Sign Out" variant="ghost" onClick={onLogout} textStyle={{ color: THEME.danger }} style={{ width: "100%", elevation: 0 }} />
      </View>
    </ScrollView>
  );
};

const EventsScreen = () => {
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [registered, setRegistered] = useState(null);

  const handleRegister = (id) => {
    setEvents(ev => ev.map(e => e.id === id ? { ...e, registered: true } : e));
    setRegistered(id);
    setTimeout(() => setRegistered(null), 2000);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <SectionHeader title="Upcoming Events" />
      {events.map(e => (
        <Card key={e.id}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", marginBottom: 12 }}>
            <View style={{ width: 50, height: 50, borderRadius: 12, backgroundColor: THEME.primary + "12", alignItems: "center", justifyContent: "center", marginRight: 12 }}>
              <Text style={{ fontSize: 16, fontWeight: "800", color: THEME.primary, lineHeight: 18 }}>{e.date.split(" ")[0]}</Text>
              <Text style={{ fontSize: 10, color: THEME.primary, fontWeight: "600" }}>{e.date.split(" ")[1]}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 14, fontWeight: "700", color: THEME.dark }}>{e.title}</Text>
              <Text style={{ fontSize: 12, color: THEME.textMuted, marginTop: 3 }}>{e.time} • {e.location}</Text>
              <View style={{ marginTop: 6, flexDirection: "row", alignItems: "center" }}>
                <View style={{ height: 4, flex: 1, backgroundColor: THEME.lightGray, borderRadius: 2, overflow: "hidden", marginRight: 6 }}>
                  <View style={{ height: "100%", width: `${(e.spots / e.total) * 100}%`, backgroundColor: THEME.primary, borderRadius: 2 }} />
                </View>
                <Text style={{ fontSize: 11, color: THEME.textMuted }}>{e.spots}/{e.total} spots</Text>
              </View>
            </View>
          </View>
          {e.registered ? (
            <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: 10, paddingHorizontal: 14, backgroundColor: THEME.success + "12", borderRadius: 10 }}>
              <Icon name="check" size={16} color={THEME.success} style={{ marginRight: 8 }} />
              <Text style={{ fontSize: 13, fontWeight: "600", color: THEME.success }}>
                {registered === e.id ? "Registered Successfully!" : "You are registered"}
              </Text>
            </View>
          ) : (
            <Btn label="Register Now" onClick={() => handleRegister(e.id)} style={{ width: "100%" }} />
          )}
        </Card>
      ))}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const MeetingsScreen = ({ onBack }) => {
  const [view, setView] = useState("list");
  const [member, setMember] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setView("list"); }, 1500);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
        <TouchableOpacity onPress={onBack} style={{ padding: 4, marginRight: 10 }}>
          <Icon name="arrow_right" size={20} color={THEME.primary} style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
        <Text style={{ fontSize: 17, fontWeight: "700", color: THEME.dark }}>One-to-One Meetings</Text>
      </View>

      <View style={{ flexDirection: "row", marginBottom: 16 }}>
        <Btn label="History" variant={view === "list" ? "primary" : "ghost"} onClick={() => setView("list")} small style={{ flex: 1, marginRight: 10 }} />
        <Btn label="Log Meeting" variant={view === "add" ? "primary" : "ghost"} onClick={() => setView("add")} small style={{ flex: 1 }} />
      </View>

      {view === "list" ? (
        MOCK_MEETINGS.map(m => (
          <Card key={m.id}>
            <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
              <View style={{ width: 36, height: 36, borderRadius: 9, backgroundColor: "#7c3aed14", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
                <Icon name="meeting" size={16} color="#7c3aed" />
              </View>
              <View>
                <Text style={{ fontSize: 14, fontWeight: "700", color: THEME.dark }}>{m.member}</Text>
                <Text style={{ fontSize: 12, color: THEME.textMuted }}>{m.date}</Text>
              </View>
            </View>
            <View style={{ backgroundColor: THEME.lightGray, borderRadius: 8, paddingVertical: 8, paddingHorizontal: 10 }}>
              <Text style={{ fontSize: 13, color: THEME.gray }}>{m.notes}</Text>
            </View>
          </Card>
        ))
      ) : (
        <Card>
          {submitted ? (
            <View style={{ alignItems: "center", paddingVertical: 24 }}>
              <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: THEME.success + "18", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon name="check" size={28} color={THEME.success} />
              </View>
              <Text style={{ fontSize: 16, fontWeight: "700", color: THEME.dark }}>Meeting Logged!</Text>
            </View>
          ) : (
            <View>
              <Text style={{ fontSize: 15, fontWeight: "700", color: THEME.dark, marginBottom: 16 }}>Log One-to-One</Text>
              <Select label="SELECT MEMBER" value={member || "Select Member"} onChange={setMember}
                options={["Select Member", ...MOCK_MEMBERS.map(m => m.name)]} />
              <CustomDatePicker label="DATE" value={date} onChange={setDate} />
              <Input label="MEETING NOTES" value={notes} onChange={setNotes} placeholder="What was discussed..." />
              <Btn label="Save Meeting" onClick={handleSubmit} style={{ width: "100%" }} />
            </View>
          )}
        </Card>
      )}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const VisitorsScreen = ({ onBack }) => {
  const [view, setView] = useState("list");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setView("list"); }, 1500);
  };

  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
        <TouchableOpacity onPress={onBack} style={{ padding: 4, marginRight: 10 }}>
          <Icon name="arrow_right" size={20} color={THEME.primary} style={{ transform: [{ rotate: '180deg' }] }} />
        </TouchableOpacity>
        <Text style={{ fontSize: 17, fontWeight: "700", color: THEME.dark }}>Visitor Management</Text>
      </View>
      <View style={{ flexDirection: "row", marginBottom: 16 }}>
        <Btn label="My Visitors" variant={view === "list" ? "primary" : "ghost"} onClick={() => setView("list")} small style={{ flex: 1, marginRight: 10 }} />
        <Btn label="Add Visitor" variant={view === "add" ? "primary" : "ghost"} onClick={() => setView("add")} small style={{ flex: 1 }} />
      </View>
      {view === "list" ? (
        MOCK_VISITORS.map(v => (
          <Card key={v.id}>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Avatar initials={v.name.split(" ").map(n => n[0] || "").join("").substring(0, 2).toUpperCase()} size={40} color={THEME.gray} style={{ marginRight: 10 }} />
                <View>
                  <Text style={{ fontSize: 14, fontWeight: "700", color: THEME.dark }}>{v.name}</Text>
                  <Text style={{ fontSize: 12, color: THEME.textMuted }}>{v.business} • {v.date}</Text>
                </View>
              </View>
              <Badge label={v.status} color={statusColor(v.status)} />
            </View>
          </Card>
        ))
      ) : (
        <Card>
          {submitted ? (
            <View style={{ alignItems: "center", paddingVertical: 24 }}>
              <View style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: THEME.success + "18", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon name="check" size={28} color={THEME.success} />
              </View>
              <Text style={{ fontSize: 16, fontWeight: "700", color: THEME.dark }}>Visitor Added!</Text>
            </View>
          ) : (
            <View>
              <Text style={{ fontSize: 15, fontWeight: "700", color: THEME.dark, marginBottom: 16 }}>Add New Visitor</Text>
              <Input label="VISITOR NAME" value={name} onChange={setName} placeholder="Full name" />
              <Input label="BUSINESS / PROFESSION" value={business} onChange={setBusiness} placeholder="e.g. Textile Export" />
              <Input label="MOBILE NUMBER" value={phone} onChange={setPhone} placeholder="+91 XXXXX XXXXX" keyboardType="phone-pad" />
              <Btn label="Submit Visitor" onClick={handleSubmit} style={{ width: "100%" }} />
            </View>
          )}
        </Card>
      )}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
};

const PaymentsScreen = ({ onBack }) => (
  <ScrollView style={{ flex: 1, padding: 16 }}>
    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 16 }}>
      <TouchableOpacity onPress={onBack} style={{ padding: 4, marginRight: 10 }}>
        <Icon name="arrow_right" size={20} color={THEME.primary} style={{ transform: [{ rotate: '180deg' }] }} />
      </TouchableOpacity>
      <Text style={{ fontSize: 17, fontWeight: "700", color: THEME.dark }}>Payments & Invoices</Text>
    </View>
    {MOCK_INVOICES.map(inv => (
      <Card key={inv.id}>
        <View style={{ flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <View style={{ width: 36, height: 36, borderRadius: 9, backgroundColor: inv.status === "Paid" ? "#05966914" : "#f59e0b14", alignItems: "center", justifyContent: "center", marginRight: 10 }}>
              <Icon name="payment" size={16} color={inv.status === "Paid" ? "#059669" : "#f59e0b"} />
            </View>
            <View>
              <Text style={{ fontSize: 13, fontWeight: "700", color: THEME.dark }}>{inv.title}</Text>
              <Text style={{ fontSize: 12, color: THEME.textMuted }}>Due: {inv.due}</Text>
            </View>
          </View>
          <Badge label={inv.status} color={statusColor(inv.status)} />
        </View>
        <Text style={{ fontSize: 20, fontWeight: "800", color: THEME.dark, marginBottom: 10 }}>{inv.amount}</Text>
        <View style={{ flexDirection: "row" }}>
          <Btn label="Download PDF" variant="outline" small style={{ flex: 1, marginRight: inv.status !== "Paid" ? 8 : 0 }} />
          {inv.status !== "Paid" && <Btn label="Pay Now" small style={{ flex: 1 }} />}
        </View>
      </Card>
    ))}
    <View style={{ height: 40 }} />
  </ScrollView>
);

// ─── Bottom Nav ──────────────────────────────────────────────────────────────
const BottomNav = ({ active, onNavigate }) => {
  const tabs = [
    { id: "home", label: "Home", icon: "home" },
    { id: "directory", label: "Directory", icon: "users" },
    { id: "referrals", label: "Referrals", icon: "referral" },
    { id: "events", label: "Events", icon: "calendar" },
    { id: "profile", label: "Profile", icon: "user" },
  ];
  return (
    <View style={{ flexDirection: "row", backgroundColor: THEME.white, borderTopWidth: 1, borderColor: THEME.border, paddingVertical: 8, paddingBottom: Platform.OS === 'ios' ? 24 : 12 }}>
      {tabs.map(tab => {
        const isActive = active === tab.id;
        return (
          <TouchableOpacity key={tab.id} onPress={() => onNavigate(tab.id)} style={{ flex: 1, alignItems: "center" }}>
            <View style={{ width: 36, height: 28, borderRadius: 8, backgroundColor: isActive ? THEME.primaryLight : "transparent", alignItems: "center", justifyContent: "center", marginBottom: 2 }}>
              <Icon name={tab.icon} size={18} color={isActive ? THEME.primary : THEME.textMuted} />
            </View>
            <Text style={{ fontSize: 10, fontWeight: isActive ? "700" : "500", color: isActive ? THEME.primary : THEME.textMuted }}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const AppHeader = ({ screen }) => {
  const titles = { home: "NetConnect", directory: "Member Directory", referrals: "Referrals", events: "Events", profile: "My Profile", meetings: "Meetings", visitors: "Visitors", payments: "Payments" };
  if (screen === "home") return null;
  return (
    <SafeAreaView style={{ backgroundColor: THEME.white }}>
      <View style={{ padding: 16, borderBottomWidth: 1, borderColor: THEME.border }}>
        <Text style={{ fontSize: 17, fontWeight: "700", color: THEME.dark, marginTop: Platform.OS === 'android' ? 24 : 0 }}>{titles[screen] || "NetConnect"}</Text>
      </View>
    </SafeAreaView>
  );
};

// ─── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [screen, setScreen] = useState("home");

  if (!isLoggedIn) return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;

  const isModal = !["home", "directory", "referrals", "events", "profile"].includes(screen);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: THEME.lightGray }}>
      <StatusBar barStyle="dark-content" />
      {!isModal && <AppHeader screen={screen} />}
      <View style={{ flex: 1 }}>
        {screen === "home" && <DashboardScreen onNavigate={setScreen} />}
        {screen === "directory" && <DirectoryScreen />}
        {screen === "referrals" && <ReferralScreen />}
        {screen === "profile" && <ProfileScreen onLogout={() => setIsLoggedIn(false)} onNavigate={setScreen} />}
        {screen === "events" && <EventsScreen />}
        {screen === "meetings" && <MeetingsScreen onBack={() => setScreen("home")} />}
        {screen === "visitors" && <VisitorsScreen onBack={() => setScreen("home")} />}
        {screen === "payments" && <PaymentsScreen onBack={() => setScreen("home")} />}
      </View>
      {!isModal && <BottomNav active={screen} onNavigate={setScreen} />}
    </SafeAreaView>
  );
}
