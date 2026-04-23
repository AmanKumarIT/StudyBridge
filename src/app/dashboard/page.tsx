"use client";
import styles from "./page.module.css";
import Link from "next/link";

const UNIVERSITIES = [
  { name: "Stanford University", country: "US", match: 92, tuition: "$56,169", program: "MS Computer Science" },
  { name: "Carnegie Mellon", country: "US", match: 87, tuition: "$50,100", program: "MS Data Science" },
  { name: "University of Toronto", country: "Canada", match: 84, tuition: "$45,000", program: "MS Engineering" },
];

const DEADLINES = [
  { uni: "Stanford", date: "Dec 1, 2026", days: 223, status: "upcoming" },
  { uni: "CMU", date: "Dec 15, 2026", days: 237, status: "upcoming" },
  { uni: "U of Toronto", date: "Jan 15, 2027", days: 268, status: "upcoming" },
];

export default function DashboardPage() {
  return (
    <div className={styles.dashboard}>
      <aside className={styles.sidebar}>
        <nav className={styles.sideNav}>
          <Link href="/dashboard" className={`${styles.navItem} ${styles.active}`}>📊 Dashboard</Link>
          <Link href="/explore" className={styles.navItem}>🔍 Explore</Link>
          <Link href="/tools/roi-calculator" className={styles.navItem}>📈 ROI Calculator</Link>
          <Link href="/tools/admission-predictor" className={styles.navItem}>🔮 Admission Predictor</Link>
          <Link href="/tools/timeline" className={styles.navItem}>📅 Timeline</Link>
          <Link href="/chat" className={styles.navItem}>💬 AI Mentor</Link>
          <Link href="/loans" className={styles.navItem}>🏦 Loans</Link>
          <Link href="/profile" className={styles.navItem}>👤 Profile</Link>
        </nav>
      </aside>
      <main className={styles.content}>
        <div className={styles.welcomeBar}>
          <div>
            <h1 className={styles.welcomeTitle}>Welcome back, Student! 👋</h1>
            <p className={styles.welcomeSub}>Your study abroad journey is 35% complete</p>
          </div>
          <div className={styles.readinessGauge}>
            <svg viewBox="0 0 120 120" className={styles.gauge}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border-color)" strokeWidth="8"/>
              <circle cx="60" cy="60" r="50" fill="none" stroke="url(#grad)" strokeWidth="8"
                strokeDasharray="314" strokeDashoffset="204" strokeLinecap="round"
                transform="rotate(-90 60 60)"/>
              <defs><linearGradient id="grad"><stop offset="0%" stopColor="#6C63FF"/><stop offset="100%" stopColor="#00D4AA"/></linearGradient></defs>
              <text x="60" y="55" textAnchor="middle" fill="var(--text-primary)" fontSize="24" fontWeight="800">35</text>
              <text x="60" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Readiness</text>
            </svg>
          </div>
        </div>

        <div className={styles.statsRow}>
          {[{ icon: "🔥", val: "3", label: "Day Streak" }, { icon: "⭐", val: "150", label: "Total XP" },
            { icon: "🏅", val: "2", label: "Badges" }, { icon: "📚", val: "3", label: "Saved Unis" }].map((s, i) => (
            <div key={i} className="glass-card" style={{ textAlign: "center", padding: "1.5rem" }}>
              <div style={{ fontSize: "2rem" }}>{s.icon}</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 800, marginTop: "0.5rem" }}>{s.val}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionHead}>🎯 Recommended Universities</h2>
          <div className={styles.uniCards}>
            {UNIVERSITIES.map((u, i) => (
              <div key={i} className={`glass-card ${styles.uniCard}`}>
                <div className={styles.uniHeader}>
                  <h3 className={styles.uniName}>{u.name}</h3>
                  <span className="badge badge-primary">{u.match}% Match</span>
                </div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>{u.program}</p>
                <div className={styles.uniMeta}>
                  <span>🌍 {u.country}</span><span>💰 {u.tuition}/yr</span>
                </div>
                <Link href="/explore" className="btn btn-secondary btn-sm" style={{ width: "100%", marginTop: "1rem" }}>Explore →</Link>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.bottomGrid}>
          <section className="glass-card">
            <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>📅 Upcoming Deadlines</h3>
            {DEADLINES.map((d, i) => (
              <div key={i} className={styles.deadlineItem}>
                <div><strong>{d.uni}</strong><br/><span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{d.date}</span></div>
                <span className="badge badge-warning">{d.days} days</span>
              </div>
            ))}
          </section>
          <section className="glass-card">
            <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>🏦 Loan Readiness</h3>
            <div style={{ textAlign: "center", padding: "1rem 0" }}>
              <div style={{ fontSize: "3rem", fontWeight: 800, color: "var(--secondary)" }}>78</div>
              <div style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>Readiness Score</div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: "78%" }}/></div>
              <Link href="/loans" className="btn btn-primary btn-sm" style={{ marginTop: "1.5rem" }}>Check Loan Offers →</Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
