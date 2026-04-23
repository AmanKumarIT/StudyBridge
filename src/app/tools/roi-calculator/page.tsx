"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function ROICalculatorPage() {
  const [form, setForm] = useState({ university: "Stanford University", country: "US", program: "Computer Science", tuition: 56169, living: 22000, duration: 2, loan: 50000, scholarship: 0, rate: 10, tenure: 10 });
  const [result, setResult] = useState<any>(null);
  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const calculate = () => {
    const totalCost = form.tuition + form.living * form.duration;
    const netCost = totalCost - form.scholarship;
    const salaries: Record<string, number> = { US: 110000, UK: 65000, Canada: 80000, Germany: 60000, Australia: 70000 };
    const base = salaries[form.country] || 75000;
    const traj = Array.from({ length: 5 }, (_, i) => Math.round(base * 1.08 ** i));
    let cum = 0, be = 5;
    for (let y = 1; y <= 15; y++) { cum += base * 1.08 ** (y - 1); if (cum >= netCost) { be = y; break; } }
    const roi = ((traj.reduce((a, b) => a + b, 0) - netCost) / netCost * 100);
    let emi = null;
    if (form.loan > 0) { const mr = form.rate / 100 / 12; const tm = form.tenure * 12; emi = Math.round(form.loan * mr * (1 + mr) ** tm / ((1 + mr) ** tm - 1)); }
    setResult({ totalCost, netCost, base, traj, be, roi: roi.toFixed(1), emi });
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>ROI Calculator 📊</h1>
        <p className={styles.sub}>Calculate your return on investment with salary projections and EMI planning</p>
        <div className={styles.layout}>
          <div className="glass-card">
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Input Parameters</h3>
            <div className="form-group"><label className="form-label">University</label><input className="form-input" value={form.university} onChange={e => set("university", e.target.value)} /></div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Country</label>
                <select className="form-select" value={form.country} onChange={e => set("country", e.target.value)}>
                  {["US","UK","Canada","Germany","Australia"].map(c => <option key={c}>{c}</option>)}
                </select></div>
              <div className="form-group"><label className="form-label">Program</label>
                <select className="form-select" value={form.program} onChange={e => set("program", e.target.value)}>
                  {["Computer Science","Data Science","Engineering","Business/MBA","Finance"].map(p => <option key={p}>{p}</option>)}
                </select></div>
            </div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Total Tuition (USD)</label><input className="form-input" type="number" value={form.tuition} onChange={e => set("tuition", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Living Cost/yr (USD)</label><input className="form-input" type="number" value={form.living} onChange={e => set("living", +e.target.value)} /></div>
            </div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Loan Amount (USD)</label><input className="form-input" type="number" value={form.loan} onChange={e => set("loan", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Scholarship (USD)</label><input className="form-input" type="number" value={form.scholarship} onChange={e => set("scholarship", +e.target.value)} /></div>
            </div>
            <div className="grid grid-2">
              <div className="form-group"><label className="form-label">Interest Rate (%)</label><input className="form-input" type="number" step="0.1" value={form.rate} onChange={e => set("rate", +e.target.value)} /></div>
              <div className="form-group"><label className="form-label">Tenure (years)</label><input className="form-input" type="number" value={form.tenure} onChange={e => set("tenure", +e.target.value)} /></div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: "100%" }} onClick={calculate}>Calculate ROI →</button>
          </div>

          {result && (
            <div className={styles.results}>
              <div className={styles.resultGrid}>
                <div className="glass-card stat-card"><div className="stat-value text-gradient">{result.roi}%</div><div className="stat-label">5-Year ROI</div></div>
                <div className="glass-card stat-card"><div className="stat-value" style={{ color: "var(--secondary)" }}>{result.be} yr</div><div className="stat-label">Break-even</div></div>
                <div className="glass-card stat-card"><div className="stat-value">${(result.base / 1000).toFixed(0)}K</div><div className="stat-label">Year 1 Salary</div></div>
                {result.emi && <div className="glass-card stat-card"><div className="stat-value" style={{ color: "var(--accent)" }}>${result.emi}</div><div className="stat-label">Monthly EMI</div></div>}
              </div>
              <div className="glass-card">
                <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>5-Year Salary Trajectory</h3>
                <div className={styles.barChart}>
                  {result.traj.map((s: number, i: number) => (
                    <div key={i} className={styles.bar}>
                      <div className={styles.barFill} style={{ height: `${(s / result.traj[4]) * 100}%` }} />
                      <span className={styles.barLabel}>${(s / 1000).toFixed(0)}K</span>
                      <span className={styles.barYear}>Year {i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card">
                <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>Cost Breakdown</h3>
                <div className={styles.costRow}><span>Total Cost</span><span style={{ fontWeight: 700 }}>${result.totalCost.toLocaleString()}</span></div>
                <div className={styles.costRow}><span>Net Cost (after scholarship)</span><span style={{ fontWeight: 700, color: "var(--secondary)" }}>${result.netCost.toLocaleString()}</span></div>
                <div className={styles.costRow}><span>INR Equivalent</span><span style={{ fontWeight: 700 }}>₹{(result.netCost * 83.5 / 100000).toFixed(1)}L</span></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
