"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const BADGES = [
  { icon: "🎯", name: "Profile Complete", earned: true },
  { icon: "🔍", name: "Explorer", earned: true },
  { icon: "📊", name: "ROI Master", earned: false },
  { icon: "🔮", name: "Predictor", earned: false },
  { icon: "📅", name: "Planner", earned: false },
  { icon: "🏦", name: "Loan Ready", earned: false },
  { icon: "💬", name: "Chat Pro", earned: false },
  { icon: "🔥", name: "Streak King", earned: false },
];

export default function ProfilePage() {
  const [tab, setTab] = useState("profile");
  const [p, setP] = useState({
    name: "Student User", email: "student@example.com", phone: "+91 98765 43210",
    degree: "B.Tech", year: "Final Year", uni: "IIT Delhi",
    gpa: 8.5, scale: 10, field: "Computer Science",
    gre: 320, ielts: 7.5, workExp: 1, research: 0, extra: 7,
    countries: ["US", "Canada"] as string[], programs: ["Computer Science", "Data Science"] as string[],
    intake: "Fall 2026", budgetMin: 20000, budgetMax: 60000,
    goals: "Build a career in AI/ML at a top tech company",
  });
  const set = (k: string, v: any) => setP(prev => ({ ...prev, [k]: v }));
  const toggle = (k: "countries" | "programs", v: string) => {
    const arr = p[k]; set(k, arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div className={styles.avatar}>👤</div>
            <div>
              <h1 style={{ fontWeight: 900, fontSize: "var(--font-2xl)" }}>{p.name}</h1>
              <p style={{ color: "var(--text-muted)", fontSize: "var(--font-sm)" }}>{p.email}</p>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                <span className="badge badge-primary">🔥 3 Day Streak</span>
                <span className="badge badge-success">⭐ 150 XP</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.tabs}>
          {[["profile","👤 Personal"],["academic","🎓 Academic"],["prefs","🌍 Preferences"],["badges","🏅 Badges"]].map(([k,l]) => (
            <button key={k} className={`${styles.tab} ${tab===k ? styles.tabActive : ""}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        <div className="glass-card" style={{ padding: "2rem" }}>
          {tab === "profile" && (<div>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Personal Information</h3>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={p.name} onChange={e => set("name", e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Email</label><input className="form-input" value={p.email} onChange={e => set("email", e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={p.phone} onChange={e => set("phone", e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Career Goals</label><input className="form-input" value={p.goals} onChange={e => set("goals", e.target.value)} /></div>
            </div>
            <button className="btn btn-primary" style={{ marginTop: "1rem" }}>Save Changes</button>
          </div>)}

          {tab === "academic" && (<div>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Academic Profile</h3>
            <div className="grid grid-3">
              <div className="form-group"><label className="form-label">Degree</label>
                <select className="form-select" value={p.degree} onChange={e => set("degree", e.target.value)}>
                  {["B.Tech","B.E.","B.Sc","BCA","B.Com","BA"].map(d => <option key={d}>{d}</option>)}
                </select></div>
              <div className="form-group"><label className="form-label">Year</label>
                <select className="form-select" value={p.year} onChange={e => set("year", e.target.value)}>
                  {["2nd Year","3rd Year","Final Year","Graduate","Working Professional"].map(y => <option key={y}>{y}</option>)}
                </select></div>
              <div className="form-group"><label className="form-label">University</label><input className="form-input" value={p.uni} onChange={e => set("uni", e.target.value)} /></div>
            </div>
            <div className="grid grid-4">
              <div className="form-group"><label className="form-label">GPA</label><input className="form-input" type="number" step="0.1" value={p.gpa} onChange={e => set("gpa",+e.target.value)} /></div>
              <div className="form-group"><label className="form-label">GRE</label><input className="form-input" type="number" value={p.gre} onChange={e => set("gre",+e.target.value)} /></div>
              <div className="form-group"><label className="form-label">IELTS</label><input className="form-input" type="number" step="0.5" value={p.ielts} onChange={e => set("ielts",+e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Work Exp (yrs)</label><input className="form-input" type="number" step="0.5" value={p.workExp} onChange={e => set("workExp",+e.target.value)} /></div>
            </div>
            <button className="btn btn-primary" style={{ marginTop: "1rem" }}>Save Academic Profile</button>
          </div>)}

          {tab === "prefs" && (<div>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Study Abroad Preferences</h3>
            <div className="form-group"><label className="form-label">Target Countries</label>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {["US","UK","Canada","Germany","Australia","Singapore"].map(c => (
                  <button key={c} type="button" onClick={() => toggle("countries",c)}
                    className={`badge ${p.countries.includes(c) ? "badge-primary" : "badge-warning"}`}
                    style={{ cursor: "pointer", padding: "0.5rem 1rem" }}>{c}</button>
                ))}
              </div>
            </div>
            <div className="form-group" style={{ marginTop: "1.5rem" }}><label className="form-label">Target Programs</label>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {["Computer Science","Data Science","Engineering","MBA","Finance"].map(pr => (
                  <button key={pr} type="button" onClick={() => toggle("programs",pr)}
                    className={`badge ${p.programs.includes(pr) ? "badge-primary" : "badge-warning"}`}
                    style={{ cursor: "pointer", padding: "0.5rem 1rem" }}>{pr}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-3" style={{ marginTop: "1.5rem" }}>
              <div className="form-group"><label className="form-label">Intake</label>
                <select className="form-select" value={p.intake} onChange={e => set("intake", e.target.value)}>
                  <option>Fall 2026</option><option>Spring 2027</option><option>Fall 2027</option>
                </select></div>
              <div className="form-group"><label className="form-label">Budget Min (USD)</label><input className="form-input" type="number" value={p.budgetMin} onChange={e => set("budgetMin",+e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Budget Max (USD)</label><input className="form-input" type="number" value={p.budgetMax} onChange={e => set("budgetMax",+e.target.value)} /></div>
            </div>
            <button className="btn btn-primary" style={{ marginTop: "1rem" }}>Save Preferences</button>
          </div>)}

          {tab === "badges" && (<div>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>🏅 Your Badges</h3>
            <div className="grid grid-4">
              {BADGES.map((b,i) => (
                <div key={i} className="glass-card" style={{ textAlign: "center", padding: "1.5rem", opacity: b.earned ? 1 : 0.4 }}>
                  <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{b.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{b.name}</div>
                  {b.earned && <span className="badge badge-success" style={{ marginTop: "0.5rem" }}>Earned ✓</span>}
                </div>
              ))}
            </div>
          </div>)}
        </div>

        <div style={{ marginTop: "2rem" }}>
          <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>🔗 Quick Links</h3>
          <div className="grid grid-3">
            <Link href="/tools/admission-predictor" className="glass-card" style={{ textAlign: "center", padding: "1.5rem" }}>🔮 Admission Predictor</Link>
            <Link href="/tools/roi-calculator" className="glass-card" style={{ textAlign: "center", padding: "1.5rem" }}>📊 ROI Calculator</Link>
            <Link href="/loans" className="glass-card" style={{ textAlign: "center", padding: "1.5rem" }}>🏦 Loan Offers</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
