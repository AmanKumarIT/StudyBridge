"use client";
import { useState } from "react";
import styles from "./page.module.css";

const MILESTONES_TEMPLATE = [
  { week: 1, title: "Research & Shortlist", desc: "Finalize target universities and programs. Use the AI Career Navigator.", category: "research", icon: "🔍" },
  { week: 2, title: "Standardized Tests", desc: "Register for GRE/GMAT. Begin focused preparation plan.", category: "test_prep", icon: "📝" },
  { week: 4, title: "Take GRE/GMAT", desc: "Complete standardized test. Aim for target scores.", category: "test_prep", icon: "🎯" },
  { week: 5, title: "English Proficiency", desc: "Take IELTS/TOEFL if not already completed.", category: "test_prep", icon: "🗣️" },
  { week: 6, title: "SOP First Draft", desc: "Write your Statement of Purpose. Use AI Mentor for feedback.", category: "documents", icon: "✍️" },
  { week: 7, title: "Request LORs", desc: "Reach out to 3 professors/managers for recommendation letters.", category: "documents", icon: "📬" },
  { week: 8, title: "Resume & CV", desc: "Update your resume tailored for graduate admissions.", category: "documents", icon: "📄" },
  { week: 9, title: "SOP Final Draft", desc: "Finalize your SOP with multiple rounds of review.", category: "documents", icon: "✅" },
  { week: 10, title: "Financial Planning", desc: "Calculate costs using the ROI Calculator. Check loan eligibility.", category: "financial", icon: "💰" },
  { week: 11, title: "Submit Applications", desc: "Submit applications to all shortlisted universities.", category: "application", icon: "🚀" },
  { week: 14, title: "Track Applications", desc: "Monitor application status. Respond to any requests from universities.", category: "application", icon: "📊" },
  { week: 18, title: "Accept Offer", desc: "Compare admits, accept your top choice. Pay deposit.", category: "application", icon: "🎉" },
  { week: 20, title: "Visa Application", desc: "Gather documents. Book visa slot. Prepare for interview.", category: "visa", icon: "🛂" },
  { week: 22, title: "Loan Finalization", desc: "Complete loan application. Get disbursement schedule.", category: "financial", icon: "🏦" },
  { week: 24, title: "Pre-Departure", desc: "Book flights, arrange accommodation, forex cards, travel insurance.", category: "travel", icon: "✈️" },
];

const CATEGORIES: Record<string, { color: string; label: string }> = {
  research: { color: "#6C63FF", label: "Research" },
  test_prep: { color: "#FF6B35", label: "Test Prep" },
  documents: { color: "#00D4AA", label: "Documents" },
  financial: { color: "#FBBF24", label: "Financial" },
  application: { color: "#8B5CF6", label: "Application" },
  visa: { color: "#EC4899", label: "Visa" },
  travel: { color: "#14B8A6", label: "Travel" },
};

export default function TimelinePage() {
  const [intake, setIntake] = useState("Fall 2026");
  const [country, setCountry] = useState("US");
  const [stage, setStage] = useState("researching");
  const [generated, setGenerated] = useState(false);
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const toggleComplete = (week: number) => {
    setCompleted(prev => {
      const next = new Set(prev);
      if (next.has(week)) next.delete(week); else next.add(week);
      return next;
    });
  };

  const progress = generated ? Math.round((completed.size / MILESTONES_TEMPLATE.length) * 100) : 0;

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Application Timeline 📅</h1>
        <p className={styles.sub}>AI-generated week-by-week roadmap for your study abroad journey</p>

        {!generated ? (
          <div className={`glass-card ${styles.setupCard}`}>
            <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>Configure Your Timeline</h3>
            <div className="grid grid-3">
              <div className="form-group">
                <label className="form-label">Target Intake</label>
                <select className="form-select" value={intake} onChange={e => setIntake(e.target.value)}>
                  <option>Fall 2026</option>
                  <option>Spring 2027</option>
                  <option>Fall 2027</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Target Country</label>
                <select className="form-select" value={country} onChange={e => setCountry(e.target.value)}>
                  {["US", "UK", "Canada", "Germany", "Australia", "Singapore"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Current Stage</label>
                <select className="form-select" value={stage} onChange={e => setStage(e.target.value)}>
                  <option value="researching">Researching</option>
                  <option value="preparing">Preparing</option>
                  <option value="applying">Applying</option>
                </select>
              </div>
            </div>
            <button className="btn btn-primary btn-lg" style={{ width: "100%", marginTop: "1rem" }} onClick={() => setGenerated(true)}>
              Generate Timeline →
            </button>
          </div>
        ) : (
          <>
            <div className={styles.progressHeader}>
              <div className={styles.progressInfo}>
                <h3 style={{ fontWeight: 700 }}>Timeline for {intake} — {country}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{completed.size} of {MILESTONES_TEMPLATE.length} milestones completed</p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="progress-bar" style={{ width: 200 }}>
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <span className="badge badge-primary">{progress}%</span>
                <button className="btn btn-secondary btn-sm" onClick={() => setGenerated(false)}>⚙️ Reconfigure</button>
              </div>
            </div>

            <div className={styles.categoryLegend}>
              {Object.entries(CATEGORIES).map(([key, val]) => (
                <div key={key} className={styles.legendItem}>
                  <div className={styles.legendDot} style={{ background: val.color }} />
                  <span>{val.label}</span>
                </div>
              ))}
            </div>

            <div className={styles.timeline}>
              {MILESTONES_TEMPLATE.map((m, i) => {
                const cat = CATEGORIES[m.category] || CATEGORIES.research;
                const done = completed.has(m.week);
                return (
                  <div key={i} className={`${styles.milestoneItem} ${done ? styles.milestoneDone : ""}`} onClick={() => toggleComplete(m.week)}>
                    <div className={styles.milestoneConnector}>
                      <div className={styles.milestoneDot} style={{ borderColor: cat.color, background: done ? cat.color : "transparent" }}>
                        {done && <span style={{ color: "#fff", fontSize: "0.7rem" }}>✓</span>}
                      </div>
                      {i < MILESTONES_TEMPLATE.length - 1 && <div className={styles.milestoneLine} />}
                    </div>
                    <div className={`glass-card ${styles.milestoneCard}`} style={{ borderLeftColor: cat.color }}>
                      <div className={styles.milestoneHeader}>
                        <span className={styles.milestoneIcon}>{m.icon}</span>
                        <div>
                          <h4 className={styles.milestoneTitle}>{m.title}</h4>
                          <span className="badge" style={{ background: `${cat.color}22`, color: cat.color }}>Week {m.week}</span>
                        </div>
                      </div>
                      <p className={styles.milestoneDesc}>{m.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
