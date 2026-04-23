"use client";
import { useState } from "react";
import styles from "../roi-calculator/page.module.css";

export default function AdmissionPredictorPage() {
  const [form, setForm] = useState({ gpa: 8.5, scale: 10, gre: 320, ielts: 7.5, workExp: 1, research: 0, extra: 6, tier: 2 });
  const [result, setResult] = useState<any>(null);
  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const predict = () => {
    const gn = form.gpa / form.scale, gren = (form.gre - 260) / 80, en = form.ielts / 9;
    const wn = Math.min(form.workExp / 5, 1), rn = Math.min(form.research / 5, 1), xn = form.extra / 10;
    const raw = gn * 0.25 + gren * 0.20 + en * 0.10 + wn * 0.15 + rn * 0.10 + xn * 0.05;
    const tiers: Record<number,number> = { 1: 0.10, 2: 0.25, 3: 0.45, 4: 0.65, 5: 0.80 };
    const prob = Math.min(Math.max(raw * 100 * (0.5 + (tiers[form.tier] || 0.5) * 0.5), 5), 95);
    const insights = [];
    if (gn < 0.7) insights.push("📉 GPA is below competitive threshold");
    if (gn >= 0.8) insights.push("📈 GPA is a strong point");
    if (gren < 0.6) insights.push("📉 GRE score could be improved");
    if (gren >= 0.75) insights.push("📈 GRE score is competitive");
    if (wn < 0.2) insights.push("💡 Gain relevant work experience");
    if (en >= 0.78) insights.push("📈 English proficiency is strong");
    const recs = [];
    if (gren < 0.6) recs.push("Consider retaking GRE — aim for 325+");
    if (en < 0.7) recs.push("Improve IELTS to 7.0+ for better chances");
    if (wn < 0.2) recs.push("Seek internships to boost your profile");
    if (gn < 0.7) recs.push("Strengthen SOP and LORs to compensate for GPA");
    if (recs.length === 0) recs.push("Your profile is strong — focus on an exceptional SOP!");
    setResult({ prob: prob.toFixed(1), insights, recs, conf: prob > 60 ? "High" : prob > 35 ? "Medium" : "Low" });
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Admission Predictor 🔮</h1>
        <p className={styles.sub}>AI-powered admission probability with personalized insights</p>
        <div className={styles.layout}>
          <div className="glass-card">
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Your Profile</h3>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">GPA</label><input className="form-input" type="number" step="0.1" value={form.gpa} onChange={e => set("gpa", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">GPA Scale</label><input className="form-input" type="number" value={form.scale} onChange={e => set("scale", +e.target.value)} /></div>
            </div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">GRE Score</label><input className="form-input" type="number" value={form.gre} onChange={e => set("gre", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">IELTS Score</label><input className="form-input" type="number" step="0.5" value={form.ielts} onChange={e => set("ielts", +e.target.value)} /></div>
            </div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Work Experience (yrs)</label><input className="form-input" type="number" step="0.5" value={form.workExp} onChange={e => set("workExp", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Research Papers</label><input className="form-input" type="number" value={form.research} onChange={e => set("research", +e.target.value)} /></div>
            </div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Extracurricular (0-10)</label><input className="form-input" type="number" value={form.extra} onChange={e => set("extra", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">University Tier</label>
                <select className="form-select" value={form.tier} onChange={e => set("tier", +e.target.value)}>
                  <option value={1}>Tier 1 (Top 20)</option><option value={2}>Tier 2 (Top 50)</option><option value={3}>Tier 3 (Top 100)</option><option value={4}>Tier 4 (Top 200)</option><option value={5}>Tier 5 (Others)</option>
                </select></div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: "100%" }} onClick={predict}>Predict Admission →</button>
          </div>

          {result && (
            <div className={styles.results}>
              <div className="glass-card" style={{ textAlign: "center", padding: "2.5rem" }}>
                <svg viewBox="0 0 160 160" style={{ width: 160, height: 160, margin: "0 auto" }}>
                  <circle cx="80" cy="80" r="65" fill="none" stroke="var(--border-color)" strokeWidth="10"/>
                  <circle cx="80" cy="80" r="65" fill="none" stroke={+result.prob > 60 ? "#00D4AA" : +result.prob > 35 ? "#FF6B35" : "#EF4444"} strokeWidth="10"
                    strokeDasharray="408" strokeDashoffset={408 - (408 * +result.prob / 100)} strokeLinecap="round" transform="rotate(-90 80 80)"/>
                  <text x="80" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="32" fontWeight="800">{result.prob}%</text>
                  <text x="80" y="95" textAnchor="middle" fill="var(--text-muted)" fontSize="12">Probability</text>
                </svg>
                <div style={{ marginTop: "1rem" }}>
                  <span className={`badge ${result.conf === "High" ? "badge-success" : result.conf === "Medium" ? "badge-warning" : "badge-danger"}`}>Confidence: {result.conf}</span>
                </div>
              </div>
              <div className="glass-card">
                <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>📊 Profile Insights</h3>
                {result.insights.map((ins: string, i: number) => <div key={i} style={{ padding: "0.5rem 0", fontSize: "0.9rem", borderBottom: "1px solid var(--border-color)" }}>{ins}</div>)}
              </div>
              <div className="glass-card">
                <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>💡 Recommendations</h3>
                {result.recs.map((r: string, i: number) => <div key={i} style={{ padding: "0.5rem 0", fontSize: "0.9rem", borderBottom: "1px solid var(--border-color)" }}>{r}</div>)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
