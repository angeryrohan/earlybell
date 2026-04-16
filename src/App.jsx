import { useState, useEffect } from "react";

const MACHINES = [
  { id: 1, name: "Induction Motor #1", type: "Motor", location: "Line A", rpm: 2940, power: "15 kW", oem: "Kirloskar", installed: "2019", health: 23, daysToFailure: 6, status: "critical", temp: 78, vibration: 12.4, bearing: 18, lastMaint: "12 Jan 2026", fault: "Inner race bearing defect — BPFI spike at 162 Hz", action: "Replace 6205-2RS bearing. Estimated part cost ₹850. Schedule within 5 days.", hourlyLoss: 18000, trend: [88, 82, 74, 65, 51, 38, 23] },
  { id: 2, name: "Coolant Pump #3", type: "Pump", location: "Line B", rpm: 1450, power: "7.5 kW", oem: "CRI", installed: "2020", health: 41, daysToFailure: 14, status: "warning", temp: 62, vibration: 8.7, bearing: 45, lastMaint: "28 Feb 2026", fault: "Shaft misalignment — elevated 2x running speed", action: "Realign pump-motor coupling. Laser alignment recommended.", hourlyLoss: 12000, trend: [91, 87, 80, 72, 61, 52, 41] },
  { id: 3, name: "Air Compressor #1", type: "Compressor", location: "Utility", rpm: 980, power: "30 kW", oem: "Elgi", installed: "2017", health: 58, daysToFailure: 28, status: "warning", temp: 71, vibration: 6.2, bearing: 62, lastMaint: "05 Mar 2026", fault: "Early stage imbalance — 1x amplitude rising", action: "Check for fouling or mass loss on impeller. Plan inspection in next scheduled downtime.", hourlyLoss: 25000, trend: [90, 88, 84, 78, 71, 64, 58] },
  { id: 4, name: "CNC Spindle Motor", type: "Motor", location: "Line A", rpm: 8000, power: "11 kW", oem: "Fanuc", installed: "2021", health: 72, daysToFailure: 45, status: "watch", temp: 55, vibration: 3.1, bearing: 75, lastMaint: "20 Mar 2026", fault: "Minor outer race wear developing — monitor BPFO at 89 Hz", action: "No immediate action. Recheck in 2 weeks. Order spare bearing.", hourlyLoss: 42000, trend: [95, 93, 90, 86, 82, 77, 72] },
  { id: 5, name: "Exhaust Fan #2", type: "Fan", location: "Line C", rpm: 1440, power: "5.5 kW", oem: "Crompton", installed: "2018", health: 85, daysToFailure: 90, status: "healthy", temp: 44, vibration: 1.8, bearing: 88, lastMaint: "10 Apr 2026", fault: "No faults detected", action: "Routine check in 60 days.", hourlyLoss: 5000, trend: [92, 91, 90, 89, 88, 86, 85] },
  { id: 6, name: "Hydraulic Press Motor", type: "Motor", location: "Line B", rpm: 1460, power: "22 kW", oem: "ABB", installed: "2016", health: 79, daysToFailure: 60, status: "healthy", temp: 51, vibration: 2.4, bearing: 82, lastMaint: "01 Apr 2026", fault: "No faults detected", action: "Routine check in 45 days.", hourlyLoss: 30000, trend: [90, 89, 87, 85, 83, 81, 79] },
  { id: 7, name: "Conveyor Drive #1", type: "Motor", location: "Line A", rpm: 960, power: "3.7 kW", oem: "Bharat Bijlee", installed: "2015", health: 34, daysToFailure: 10, status: "critical", temp: 74, vibration: 10.8, bearing: 29, lastMaint: "15 Dec 2025", fault: "Looseness detected — multiple harmonics of 1x with half-harmonics", action: "Tighten foundation bolts and recheck. If persists, inspect bearing housing.", hourlyLoss: 15000, trend: [82, 75, 66, 58, 49, 41, 34] },
  { id: 8, name: "Grinding Mill Motor", type: "Motor", location: "Line C", rpm: 740, power: "45 kW", oem: "Siemens", installed: "2020", health: 91, daysToFailure: 120, status: "healthy", temp: 48, vibration: 1.2, bearing: 94, lastMaint: "08 Apr 2026", fault: "No faults detected", action: "Routine check in 90 days.", hourlyLoss: 55000, trend: [95, 94, 93, 93, 92, 92, 91] },
  { id: 9, name: "Cooling Tower Fan", type: "Fan", location: "Utility", rpm: 720, power: "18.5 kW", oem: "Crompton", installed: "2019", health: 67, daysToFailure: 35, status: "watch", temp: 52, vibration: 4.5, bearing: 70, lastMaint: "22 Feb 2026", fault: "Belt wear suspected — non-synchronous frequency at 14.2 Hz", action: "Inspect and replace V-belt set during next planned stop.", hourlyLoss: 8000, trend: [89, 85, 81, 77, 74, 70, 67] },
  { id: 10, name: "Feed Pump #1", type: "Pump", location: "Line A", rpm: 2900, power: "11 kW", oem: "Kirloskar", installed: "2021", health: 48, daysToFailure: 18, status: "warning", temp: 65, vibration: 7.9, bearing: 52, lastMaint: "18 Jan 2026", fault: "Cavitation — broadband noise increase in 2-5 kHz range", action: "Check suction pressure and NPSH. Inspect impeller for pitting.", hourlyLoss: 20000, trend: [90, 84, 76, 68, 60, 54, 48] },
  { id: 11, name: "Induction Motor #4", type: "Motor", location: "Line B", rpm: 1460, power: "7.5 kW", oem: "ABB", installed: "2022", health: 88, daysToFailure: 100, status: "healthy", temp: 46, vibration: 1.5, bearing: 91, lastMaint: "02 Apr 2026", fault: "No faults detected", action: "Routine check in 75 days.", hourlyLoss: 14000, trend: [94, 93, 92, 91, 90, 89, 88] },
  { id: 12, name: "Blower Motor #2", type: "Motor", location: "Line C", rpm: 2880, power: "5.5 kW", oem: "Crompton", installed: "2018", health: 55, daysToFailure: 22, status: "warning", temp: 68, vibration: 7.1, bearing: 58, lastMaint: "10 Feb 2026", fault: "Unbalance — 1x dominant, phase stable", action: "Dynamic balance required. Schedule portable balancer.", hourlyLoss: 9000, trend: [88, 82, 76, 70, 65, 60, 55] },
  { id: 13, name: "Compressor #2", type: "Compressor", location: "Utility", rpm: 1470, power: "22 kW", oem: "Elgi", installed: "2020", health: 76, daysToFailure: 50, status: "watch", temp: 58, vibration: 3.8, bearing: 78, lastMaint: "15 Mar 2026", fault: "Slight valve chatter — low-frequency pulse at discharge", action: "Monitor. Schedule valve inspection at next planned outage.", hourlyLoss: 22000, trend: [92, 90, 87, 84, 81, 78, 76] },
  { id: 14, name: "Mixer Drive Motor", type: "Motor", location: "Line A", rpm: 960, power: "18.5 kW", oem: "Siemens", installed: "2019", health: 82, daysToFailure: 70, status: "healthy", temp: 50, vibration: 2.1, bearing: 85, lastMaint: "28 Mar 2026", fault: "No faults detected", action: "Routine check in 50 days.", hourlyLoss: 35000, trend: [93, 92, 90, 88, 86, 84, 82] },
];

const STATUS_CONFIG = {
  critical: { bg: "#FEE2E2", border: "#EF4444", text: "#991B1B", label: "CRITICAL", dot: "#EF4444" },
  warning: { bg: "#FEF3C7", border: "#F59E0B", text: "#92400E", label: "WARNING", dot: "#F59E0B" },
  watch: { bg: "#DBEAFE", border: "#3B82F6", text: "#1E40AF", label: "WATCH", dot: "#3B82F6" },
  healthy: { bg: "#D1FAE5", border: "#10B981", text: "#065F46", label: "HEALTHY", dot: "#10B981" },
};

function useIsMobile() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w < 768;
}

function HealthBar({ value, height = 6 }) {
  const color = value > 70 ? "#10B981" : value > 40 ? "#F59E0B" : "#EF4444";
  return (
    <div style={{ width: "100%", height, background: "#E5E7EB", borderRadius: height / 2 }}>
      <div style={{ width: `${value}%`, height, background: color, borderRadius: height / 2, transition: "width 0.6s ease" }} />
    </div>
  );
}

function MiniTrend({ data, color, width = 80, height = 28 }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - ((v - min) / range) * (height - 4) - 2}`).join(" ");
  return (
    <svg width={width} height={height} style={{ display: "block" }}>
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SparkBar({ label, value, max, unit, color }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6B7280", marginBottom: 3 }}>
        <span>{label}</span>
        <span style={{ fontWeight: 600, color: "#111827" }}>{value}{unit}</span>
      </div>
      <div style={{ width: "100%", height: 4, background: "#F3F4F6", borderRadius: 2 }}>
        <div style={{ width: `${Math.min((value / max) * 100, 100)}%`, height: 4, background: color, borderRadius: 2 }} />
      </div>
    </div>
  );
}

function MobileCard({ machine, onSelect }) {
  const sc = STATUS_CONFIG[machine.status];
  return (
    <div onClick={() => onSelect(machine.id)} style={{
      background: "white", borderRadius: 10, border: "1px solid #E5E7EB",
      padding: "12px 14px", marginBottom: 8, cursor: "pointer",
      borderLeft: `3px solid ${sc.dot}`
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{machine.name}</div>
          <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{machine.location} · {machine.oem} · {machine.power}</div>
        </div>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600, background: sc.bg, color: sc.text, border: `1px solid ${sc.border}30`, flexShrink: 0, marginLeft: 8 }}>
          <span style={{ width: 5, height: 5, borderRadius: 3, background: sc.dot }} />{sc.label}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>Health</div>
            <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "DM Mono, monospace", color: machine.health > 70 ? "#059669" : machine.health > 40 ? "#D97706" : "#DC2626" }}>{machine.health}</div>
          </div>
          <MiniTrend data={machine.trend} color={machine.health > 70 ? "#10B981" : machine.health > 40 ? "#F59E0B" : "#EF4444"} width={60} height={24} />
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, color: "#9CA3AF" }}>Failure in</div>
          <div style={{ fontSize: 18, fontWeight: 700, fontFamily: "DM Mono, monospace", color: machine.daysToFailure <= 14 ? "#DC2626" : machine.daysToFailure <= 30 ? "#D97706" : "#111827" }}>{machine.daysToFailure}d</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, color: "#9CA3AF" }}>Risk/day</div>
          <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "DM Mono, monospace", color: "#6B7280" }}>₹{(machine.hourlyLoss * 8 / 1000).toFixed(0)}k</div>
        </div>
      </div>
    </div>
  );
}

function MobileDetail({ machine, onClose }) {
  const sc = STATUS_CONFIG[machine.status];
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end" }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: "16px 16px 0 0", width: "100%", maxHeight: "90vh", overflow: "auto", paddingBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "center", padding: "10px 0 4px" }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: "#D1D5DB" }} />
        </div>
        <div style={{ padding: "4px 16px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{machine.name}</div>
              <div style={{ fontSize: 12, color: "#9CA3AF", marginTop: 2 }}>{machine.type} · {machine.oem} · {machine.installed} · {machine.location}</div>
            </div>
            <button onClick={onClose} style={{ background: "#F3F4F6", border: "none", borderRadius: 8, width: 32, height: 32, fontSize: 16, cursor: "pointer", flexShrink: 0, fontFamily: "inherit", color: "#6B7280", display: "flex", alignItems: "center", justifyContent: "center" }}>x</button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4 }}>Overall health</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                <span style={{ fontSize: 40, fontWeight: 700, fontFamily: "DM Mono, monospace", color: machine.health > 70 ? "#059669" : machine.health > 40 ? "#D97706" : "#DC2626" }}>{machine.health}</span>
                <span style={{ fontSize: 14, color: "#9CA3AF" }}>/100</span>
              </div>
              <HealthBar value={machine.health} height={6} />
            </div>
            <div style={{ textAlign: "center", padding: "10px 18px", borderRadius: 10, background: sc.bg, border: `1px solid ${sc.border}40` }}>
              <div style={{ fontSize: 10, color: sc.text }}>Est. failure</div>
              <div style={{ fontSize: 28, fontWeight: 700, fontFamily: "DM Mono, monospace", color: sc.text }}>{machine.daysToFailure}</div>
              <div style={{ fontSize: 10, color: sc.text }}>days</div>
            </div>
          </div>
          <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 6, fontWeight: 500 }}>Live readings</div>
          <div style={{ marginBottom: 16 }}>
            <SparkBar label="Temperature" value={machine.temp} max={100} unit="°C" color={machine.temp > 70 ? "#EF4444" : "#3B82F6"} />
            <SparkBar label="Vibration (RMS)" value={machine.vibration} max={15} unit=" mm/s" color={machine.vibration > 7 ? "#EF4444" : machine.vibration > 4 ? "#F59E0B" : "#10B981"} />
            <SparkBar label="Bearing health" value={machine.bearing} max={100} unit="%" color={machine.bearing > 60 ? "#10B981" : machine.bearing > 30 ? "#F59E0B" : "#EF4444"} />
          </div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4, fontWeight: 500 }}>Diagnosed fault</div>
            <div style={{ fontSize: 13, color: "#111827", background: "#FEF3C7", padding: "10px 12px", borderRadius: 8, lineHeight: 1.5, border: "1px solid #FDE68A" }}>{machine.fault}</div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4, fontWeight: 500 }}>Recommended action</div>
            <div style={{ fontSize: 13, color: "#065F46", background: "#D1FAE5", padding: "10px 12px", borderRadius: 8, lineHeight: 1.5, border: "1px solid #A7F3D0" }}>{machine.action}</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
            {[["RPM", machine.rpm], ["Power", machine.power], ["Last maint.", machine.lastMaint], ["Cost/hr", `₹${(machine.hourlyLoss/1000).toFixed(0)}k`]].map(([l, v]) => (
              <div key={l} style={{ background: "#F9FAFB", borderRadius: 8, padding: "10px 12px" }}>
                <div style={{ fontSize: 10, color: "#9CA3AF" }}>{l}</div>
                <div style={{ fontSize: 14, fontWeight: 600, fontFamily: l === "Last maint." ? "inherit" : "DM Mono, monospace" }}>{v}</div>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <button style={{ padding: "12px", background: "#111827", color: "white", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Schedule maintenance</button>
            <button style={{ padding: "12px", background: "white", color: "#111827", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Send alert via WhatsApp</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FactoryDashboard() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");
  const [now, setNow] = useState(new Date());
  const mobile = useIsMobile();

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const critical = MACHINES.filter(m => m.status === "critical");
  const warnings = MACHINES.filter(m => m.status === "warning");
  const totalRisk = MACHINES.filter(m => m.daysToFailure <= 30).reduce((s, m) => s + m.hourlyLoss * 8, 0);
  const avgHealth = Math.round(MACHINES.reduce((s, m) => s + m.health, 0) / MACHINES.length);
  const filtered = filter === "all" ? MACHINES : MACHINES.filter(m => m.status === filter);
  const sorted = [...filtered].sort((a, b) => a.daysToFailure - b.daysToFailure);
  const detail = selected ? MACHINES.find(m => m.id === selected) : null;

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", background: "#F8F9FB", minHeight: "100vh", color: "#111827" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <div style={{ background: "#111827", color: "white", padding: mobile ? "10px 14px" : "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: "#3B82F6", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "DM Mono, monospace", fontWeight: 700, fontSize: 11 }}>EB</div>
          <div>
            <div style={{ fontSize: mobile ? 14 : 15, fontWeight: 600 }}>Early Bell</div>
            <div style={{ fontSize: 10, color: "#9CA3AF" }}>Unit 3 — Noida</div>
          </div>
        </div>
        <div style={{ fontSize: 10, color: "#9CA3AF", textAlign: "right" }}>
          <div>{now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}</div>
          <div style={{ color: "#34D399", display: "flex", alignItems: "center", gap: 3, justifyContent: "flex-end" }}>
            <div style={{ width: 5, height: 5, borderRadius: 3, background: "#34D399" }} />Online
          </div>
        </div>
      </div>

      <div style={{ padding: mobile ? "10px 12px" : "20px 24px", maxWidth: 1200, margin: "0 auto" }}>

        <div style={{ display: "grid", gridTemplateColumns: mobile ? "1fr 1fr" : "repeat(4, minmax(0, 1fr))", gap: 8, marginBottom: mobile ? 10 : 20 }}>
          {[
            { label: "Plant health", value: avgHealth, suffix: "/100", color: avgHealth > 60 ? "#059669" : "#DC2626", bar: avgHealth },
            { label: "At risk (30d)", value: MACHINES.filter(m => m.daysToFailure <= 30).length, suffix: `/${MACHINES.length}`, color: "#DC2626", sub: `${critical.length} critical, ${warnings.length} warning` },
            { label: "Revenue at risk", value: `₹${(totalRisk / 100000).toFixed(1)}`, suffix: "L", color: "#DC2626", sub: "Next 30 days" },
            { label: "Actions due", value: MACHINES.filter(m => m.daysToFailure <= 30).length, suffix: "", color: "#111827", sub: <><span style={{ color: "#EF4444", fontWeight: 600 }}>{critical.length} urgent</span> · {warnings.length} planned</> },
          ].map((c, i) => (
            <div key={i} style={{ background: "white", borderRadius: 10, padding: mobile ? "10px" : "14px 16px", border: "1px solid #E5E7EB" }}>
              <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 2 }}>{c.label}</div>
              <div style={{ fontSize: mobile ? 20 : 28, fontWeight: 700, color: c.color, fontFamily: "DM Mono, monospace" }}>{c.value}<span style={{ fontSize: 11, fontWeight: 400, color: "#9CA3AF" }}>{c.suffix}</span></div>
              {c.bar !== undefined && <HealthBar value={c.bar} height={3} />}
              {c.sub && <div style={{ fontSize: 10, color: "#6B7280", marginTop: 2 }}>{c.sub}</div>}
            </div>
          ))}
        </div>

        {critical.length > 0 && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "10px 12px", marginBottom: mobile ? 10 : 20 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#991B1B", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ display: "inline-block", width: 7, height: 7, borderRadius: 4, background: "#EF4444", animation: "pulse 2s infinite" }} />
              IMMEDIATE ATTENTION
            </div>
            <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}`}</style>
            {critical.map(m => (
              <div key={m.id} onClick={() => setSelected(m.id)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderTop: "1px solid #FECACA", cursor: "pointer", gap: 8 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#991B1B" }}>{m.name}</span>
                  {!mobile && <span style={{ fontSize: 11, color: "#B91C1C", marginLeft: 8 }}>{m.fault}</span>}
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#DC2626", fontFamily: "DM Mono, monospace", whiteSpace: "nowrap" }}>{m.daysToFailure}d</div>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", gap: 6, marginBottom: 10, overflowX: "auto", WebkitOverflowScrolling: "touch", paddingBottom: 2 }}>
          {["all", "critical", "warning", "watch", "healthy"].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: "5px 10px", fontSize: 11, borderRadius: 6, border: "1px solid",
              borderColor: filter === f ? "#3B82F6" : "#E5E7EB",
              background: filter === f ? "#EFF6FF" : "white",
              color: filter === f ? "#1D4ED8" : "#6B7280",
              cursor: "pointer", fontWeight: 500, fontFamily: "inherit", whiteSpace: "nowrap", flexShrink: 0
            }}>{f === "all" ? `All (${MACHINES.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${MACHINES.filter(m => m.status === f).length})`}</button>
          ))}
        </div>

        {mobile ? (
          <div>
            {sorted.map(m => <MobileCard key={m.id} machine={m} onSelect={setSelected} />)}
            {detail && <MobileDetail machine={detail} onClose={() => setSelected(null)} />}
          </div>
        ) : (
          <div style={{ display: "flex", gap: 20 }}>
            <div style={{ flex: detail ? "0 0 55%" : "1 1 100%", transition: "flex 0.3s ease" }}>
              <div style={{ background: "white", borderRadius: 10, border: "1px solid #E5E7EB", overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                  <thead>
                    <tr style={{ background: "#F9FAFB" }}>
                      {["Machine", "Status", "Health", "Trend", "Days left", "Risk/day"].map((h, i) => (
                        <th key={h} style={{ textAlign: i >= 4 ? "right" : "left", padding: "10px " + (i === 0 || i === 5 ? "12px" : "8px"), fontWeight: 500, color: "#6B7280", fontSize: 11 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sorted.map(m => {
                      const sc = STATUS_CONFIG[m.status];
                      return (
                        <tr key={m.id} onClick={() => setSelected(m.id)} style={{ cursor: "pointer", background: selected === m.id ? "#F0F7FF" : "transparent", borderBottom: "1px solid #F3F4F6" }}
                          onMouseEnter={e => { if (selected !== m.id) e.currentTarget.style.background = "#FAFAFA" }}
                          onMouseLeave={e => { if (selected !== m.id) e.currentTarget.style.background = "transparent" }}>
                          <td style={{ padding: "10px 12px" }}>
                            <div style={{ fontWeight: 600, fontSize: 12 }}>{m.name}</div>
                            <div style={{ fontSize: 10, color: "#9CA3AF" }}>{m.location} · {m.oem} · {m.power}</div>
                          </td>
                          <td style={{ padding: "10px 8px" }}>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600, background: sc.bg, color: sc.text, border: `1px solid ${sc.border}30` }}>
                              <span style={{ width: 5, height: 5, borderRadius: 3, background: sc.dot }} />{sc.label}
                            </span>
                          </td>
                          <td style={{ padding: "10px 8px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span style={{ fontFamily: "DM Mono, monospace", fontSize: 12, fontWeight: 600, minWidth: 28 }}>{m.health}</span>
                              <div style={{ width: 50 }}><HealthBar value={m.health} height={4} /></div>
                            </div>
                          </td>
                          <td style={{ padding: "10px 8px" }}>
                            <MiniTrend data={m.trend} color={m.health > 70 ? "#10B981" : m.health > 40 ? "#F59E0B" : "#EF4444"} width={70} height={24} />
                          </td>
                          <td style={{ padding: "10px 8px", textAlign: "right" }}>
                            <span style={{ fontFamily: "DM Mono, monospace", fontWeight: 700, fontSize: 13, color: m.daysToFailure <= 14 ? "#DC2626" : m.daysToFailure <= 30 ? "#D97706" : "#111827" }}>{m.daysToFailure}d</span>
                          </td>
                          <td style={{ padding: "10px 12px", textAlign: "right" }}>
                            <span style={{ fontFamily: "DM Mono, monospace", fontSize: 11, color: "#6B7280" }}>₹{(m.hourlyLoss * 8 / 1000).toFixed(0)}k</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            {detail && (
              <div style={{ flex: "0 0 43%", position: "sticky", top: 20, alignSelf: "flex-start" }}>
                <div style={{ background: "white", borderRadius: 10, border: "1px solid #E5E7EB", overflow: "hidden" }}>
                  <div style={{ padding: "16px 18px", borderBottom: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div><div style={{ fontSize: 16, fontWeight: 700 }}>{detail.name}</div><div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 2 }}>{detail.type} · {detail.oem} · {detail.installed} · {detail.location}</div></div>
                    <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", fontSize: 18, color: "#9CA3AF", cursor: "pointer", padding: "0 4px", fontFamily: "inherit" }}>x</button>
                  </div>
                  <div style={{ padding: "16px 18px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4 }}>Overall health</div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                          <span style={{ fontSize: 36, fontWeight: 700, fontFamily: "DM Mono, monospace", color: detail.health > 70 ? "#059669" : detail.health > 40 ? "#D97706" : "#DC2626" }}>{detail.health}</span>
                          <span style={{ fontSize: 14, color: "#9CA3AF" }}>/100</span>
                        </div>
                        <HealthBar value={detail.health} height={6} />
                      </div>
                      <div style={{ textAlign: "center", padding: "8px 16px", borderRadius: 8, background: STATUS_CONFIG[detail.status].bg, border: `1px solid ${STATUS_CONFIG[detail.status].border}40` }}>
                        <div style={{ fontSize: 10, color: STATUS_CONFIG[detail.status].text }}>Est. failure</div>
                        <div style={{ fontSize: 24, fontWeight: 700, fontFamily: "DM Mono, monospace", color: STATUS_CONFIG[detail.status].text }}>{detail.daysToFailure}</div>
                        <div style={{ fontSize: 10, color: STATUS_CONFIG[detail.status].text }}>days</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 6, fontWeight: 500 }}>Health trend (7 weeks)</div>
                    <div style={{ marginBottom: 16 }}><MiniTrend data={detail.trend} color={detail.health > 70 ? "#10B981" : detail.health > 40 ? "#F59E0B" : "#EF4444"} width={320} height={48} /></div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 6, fontWeight: 500 }}>Live readings</div>
                    <div style={{ marginBottom: 16 }}>
                      <SparkBar label="Temperature" value={detail.temp} max={100} unit="°C" color={detail.temp > 70 ? "#EF4444" : "#3B82F6"} />
                      <SparkBar label="Vibration (RMS)" value={detail.vibration} max={15} unit=" mm/s" color={detail.vibration > 7 ? "#EF4444" : detail.vibration > 4 ? "#F59E0B" : "#10B981"} />
                      <SparkBar label="Bearing health" value={detail.bearing} max={100} unit="%" color={detail.bearing > 60 ? "#10B981" : detail.bearing > 30 ? "#F59E0B" : "#EF4444"} />
                    </div>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4, fontWeight: 500 }}>Diagnosed fault</div>
                      <div style={{ fontSize: 12, color: "#111827", background: "#FEF3C7", padding: "8px 10px", borderRadius: 6, lineHeight: 1.5, border: "1px solid #FDE68A" }}>{detail.fault}</div>
                    </div>
                    <div style={{ marginBottom: 16 }}>
                      <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 4, fontWeight: 500 }}>Recommended action</div>
                      <div style={{ fontSize: 12, color: "#065F46", background: "#D1FAE5", padding: "8px 10px", borderRadius: 6, lineHeight: 1.5, border: "1px solid #A7F3D0" }}>{detail.action}</div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 16 }}>
                      {[["RPM", detail.rpm], ["Power", detail.power], ["Last maint.", detail.lastMaint], ["Cost/hr", `₹${(detail.hourlyLoss/1000).toFixed(0)}k`]].map(([l, v]) => (
                        <div key={l} style={{ background: "#F9FAFB", borderRadius: 6, padding: "8px 10px" }}>
                          <div style={{ fontSize: 10, color: "#9CA3AF" }}>{l}</div>
                          <div style={{ fontSize: 13, fontWeight: 600, fontFamily: l === "Last maint." ? "inherit" : "DM Mono, monospace" }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={{ flex: 1, padding: "10px", background: "#111827", color: "white", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>Schedule maintenance</button>
                      <button style={{ flex: 1, padding: "10px", background: "white", color: "#111827", border: "1px solid #E5E7EB", borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Send via WhatsApp</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: mobile ? 10 : 20, background: "white", borderRadius: 10, border: "1px solid #E5E7EB", padding: mobile ? "10px 12px" : "16px 18px" }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Maintenance schedule</div>
          {MACHINES.filter(m => m.daysToFailure <= 30).sort((a, b) => a.daysToFailure - b.daysToFailure).map(m => {
            const sc = STATUS_CONFIG[m.status];
            return (
              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: mobile ? "8px 10px" : "10px 12px", background: "#F9FAFB", borderRadius: 8, borderLeft: `3px solid ${sc.dot}`, marginBottom: 6 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.name}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{m.action}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, fontFamily: "DM Mono, monospace", color: sc.text }}>{m.daysToFailure}d</div>
                  <div style={{ fontSize: 10, color: "#9CA3AF" }}>₹{(m.hourlyLoss * 8 / 1000).toFixed(0)}k/day</div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 14, padding: "12px 0", textAlign: "center", fontSize: 10, color: "#9CA3AF" }}>
          Early Bell v1.0 · 14 assets · Live · Built by Rohan Singh
        </div>
      </div>
    </div>
  );
}
