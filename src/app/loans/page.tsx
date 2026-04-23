"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const LOAN_PARTNERS = [
  { id: "hdfc-credila", name: "HDFC Credila", logo: "🏦", type: "NBFC", rateMin: 9.5, rateMax: 12.5, maxLoan: "₹1 Cr", processing: "1%", tenure: "5-15 yrs", features: ["No collateral up to ₹75L", "5-day processing", "Pre-visa disbursement"], moratorium: "24 months" },
  { id: "sbi-education", name: "SBI Education Loan", logo: "🏛️", type: "Bank", rateMin: 8.5, rateMax: 10.5, maxLoan: "₹1.5 Cr", processing: "0.5%", tenure: "5-15 yrs", features: ["Lowest interest rates", "Government-backed", "Tax benefits u/s 80E"], moratorium: "12 months" },
  { id: "prodigy-finance", name: "Prodigy Finance", logo: "🌍", type: "Fintech", rateMin: 7.5, rateMax: 14.0, maxLoan: "₹2 Cr", processing: "0%", tenure: "7-20 yrs", features: ["No collateral needed", "No co-signer needed", "Earning potential based rates"], moratorium: "6 months" },
  { id: "mpower-finance", name: "MPOWER Financing", logo: "⚡", type: "Fintech", rateMin: 8.0, rateMax: 13.5, maxLoan: "₹85L", processing: "0%", tenure: "5-10 yrs", features: ["No cosigner required", "Fixed interest rates", "Quick online process"], moratorium: "6 months" },
  { id: "auxilo-finserve", name: "Auxilo Finserve", logo: "🎓", type: "NBFC", rateMin: 10.0, rateMax: 13.0, maxLoan: "₹75L", processing: "1.5%", tenure: "3-12 yrs", features: ["Flexible repayment", "Partial disbursement", "Doorstep service"], moratorium: "18 months" },
];

export default function LoansPage() {
  const [form, setForm] = useState({ income: 800000, loan: 3000000, gpa: 8.0, degree: "B.Tech", country: "US" });
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  const checkEligibility = () => {
    let s = 50;
    if (form.income >= 1000000) s += 15; else if (form.income >= 500000) s += 8;
    if (form.gpa >= 8.5) s += 15; else if (form.gpa >= 7.0) s += 10; else if (form.gpa >= 6.0) s += 5;
    if (form.loan <= 2000000) s += 10; else if (form.loan <= 5000000) s += 5;
    s = Math.min(Math.max(s, 20), 95);
    setScore(s);
    setChecked(true);
  };

  const scoreColor = score >= 70 ? "var(--secondary)" : score >= 45 ? "var(--accent)" : "#EF4444";

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Education Loans 🏦</h1>
        <p className={styles.sub}>Check eligibility, compare offers, and apply — all in one place</p>

        {/* Eligibility Checker */}
        <div className={`glass-card ${styles.eligCard}`}>
          <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>💡 Quick Eligibility Check</h3>
          <div className="grid grid-3">
            <div className="form-group">
              <label className="form-label">Annual Family Income (₹)</label>
              <input className="form-input" type="number" value={form.income} onChange={e => set("income", +e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Loan Amount Needed (₹)</label>
              <input className="form-input" type="number" value={form.loan} onChange={e => set("loan", +e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">GPA / Percentage</label>
              <input className="form-input" type="number" step="0.1" value={form.gpa} onChange={e => set("gpa", +e.target.value)} />
            </div>
          </div>
          <div className="grid grid-2" style={{ marginTop: "0.5rem" }}>
            <div className="form-group">
              <label className="form-label">Current Degree</label>
              <select className="form-select" value={form.degree} onChange={e => set("degree", e.target.value)}>
                {["B.Tech", "B.E.", "B.Sc", "BCA", "B.Com", "BA", "MBA"].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Target Country</label>
              <select className="form-select" value={form.country} onChange={e => set("country", e.target.value)}>
                {["US", "UK", "Canada", "Germany", "Australia", "Singapore"].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button className="btn btn-primary btn-lg" style={{ width: "100%", marginTop: "0.5rem" }} onClick={checkEligibility}>Check Eligibility →</button>
        </div>

        {checked && (
          <>
            {/* Score Display */}
            <div className={styles.scoreSection}>
              <div className={`glass-card ${styles.scoreCard}`}>
                <svg viewBox="0 0 160 160" style={{ width: 140, height: 140 }}>
                  <circle cx="80" cy="80" r="65" fill="none" stroke="var(--border-color)" strokeWidth="10" />
                  <circle cx="80" cy="80" r="65" fill="none" stroke={scoreColor} strokeWidth="10"
                    strokeDasharray="408" strokeDashoffset={408 - (408 * score / 100)} strokeLinecap="round" transform="rotate(-90 80 80)" />
                  <text x="80" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="32" fontWeight="800">{score}</text>
                  <text x="80" y="95" textAnchor="middle" fill="var(--text-muted)" fontSize="12">Eligibility</text>
                </svg>
                <div style={{ marginTop: "1rem" }}>
                  <span className={`badge ${score >= 70 ? "badge-success" : score >= 45 ? "badge-warning" : "badge-danger"}`}>
                    {score >= 70 ? "High Eligibility" : score >= 45 ? "Moderate" : "Low — Improve Profile"}
                  </span>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "1rem", textAlign: "center" }}>
                  {score >= 70 ? "Great! You qualify for most lenders. See offers below." : score >= 45 ? "You qualify for some lenders. Consider a co-applicant for better rates." : "Consider adding a co-applicant or collateral to improve eligibility."}
                </p>
              </div>
              <div className={`glass-card ${styles.loanSummary}`}>
                <h4 style={{ fontWeight: 700, marginBottom: "1rem" }}>📋 Loan Summary</h4>
                <div className={styles.summaryRow}><span>Loan Amount</span><span style={{ fontWeight: 700 }}>₹{(form.loan / 100000).toFixed(1)}L</span></div>
                <div className={styles.summaryRow}><span>Est. Interest Rate</span><span style={{ fontWeight: 700, color: "var(--secondary)" }}>8.5% — 12.5%</span></div>
                <div className={styles.summaryRow}><span>Est. Monthly EMI</span><span style={{ fontWeight: 700 }}>₹{Math.round(form.loan * 0.01 / 12 * 1.5).toLocaleString()}</span></div>
                <div className={styles.summaryRow}><span>Moratorium Period</span><span style={{ fontWeight: 700 }}>6-24 months</span></div>
                <div className={styles.summaryRow}><span>Tax Benefit (80E)</span><span className="badge badge-success">Eligible</span></div>
              </div>
            </div>

            {/* Loan Partner Cards */}
            <h2 style={{ fontWeight: 800, fontSize: "var(--font-2xl)", margin: "2rem 0 1rem" }}>🏦 Matched Loan Offers</h2>
            <div className={styles.offerGrid}>
              {LOAN_PARTNERS.map((lp, i) => (
                <div key={i} className={`glass-card ${styles.offerCard}`}>
                  <div className={styles.offerHeader}>
                    <div className={styles.offerLogo}>{lp.logo}</div>
                    <div>
                      <h3 className={styles.offerName}>{lp.name}</h3>
                      <span className="badge badge-primary">{lp.type}</span>
                    </div>
                  </div>
                  <div className={styles.offerStats}>
                    <div><span className={styles.offerLabel}>Interest Rate</span><span className={styles.offerValue}>{lp.rateMin}% — {lp.rateMax}%</span></div>
                    <div><span className={styles.offerLabel}>Max Loan</span><span className={styles.offerValue}>{lp.maxLoan}</span></div>
                    <div><span className={styles.offerLabel}>Processing Fee</span><span className={styles.offerValue}>{lp.processing}</span></div>
                    <div><span className={styles.offerLabel}>Tenure</span><span className={styles.offerValue}>{lp.tenure}</span></div>
                  </div>
                  <div className={styles.offerFeatures}>
                    {lp.features.map((f, j) => <div key={j} className={styles.featureItem}>✅ {f}</div>)}
                  </div>
                  <div className={styles.offerFooter}>
                    <span className={styles.moratorium}>Moratorium: {lp.moratorium}</span>
                    <Link href={`/loans/apply?partner=${lp.id}`} className="btn btn-primary btn-sm">Apply Now →</Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
