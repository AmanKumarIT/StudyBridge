"use client";
import { use } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const UNIS: Record<string, any> = {
  mit: { name: "MIT", country: "US", city: "Cambridge, MA", rank: 1, tuition: "$57,986", rate: "4%", salary: "$130K", programs: ["CS", "Engineering", "Data Science"], match: 95, desc: "The Massachusetts Institute of Technology is a private research university renowned for its strength in physical sciences, engineering, and increasingly economics, political science, and management.", founded: "1861", students: "11,520", acceptance: "4%", deadline: "Dec 15, 2026" },
  stanford: { name: "Stanford University", country: "US", city: "Stanford, CA", rank: 3, tuition: "$56,169", rate: "4%", salary: "$135K", programs: ["CS", "Engineering", "MBA"], match: 92, desc: "Stanford University is one of the world's leading research and teaching institutions, located in the heart of Silicon Valley.", founded: "1885", students: "17,534", acceptance: "4%", deadline: "Dec 1, 2026" },
  cmu: { name: "Carnegie Mellon", country: "US", city: "Pittsburgh, PA", rank: 22, tuition: "$50,100", rate: "13%", salary: "$120K", programs: ["CS", "Data Science", "Finance"], match: 87, desc: "Carnegie Mellon University is a global research university known for its programs in computer science, engineering, and business.", founded: "1900", students: "15,818", acceptance: "13%", deadline: "Dec 15, 2026" },
  oxford: { name: "University of Oxford", country: "UK", city: "Oxford", rank: 4, tuition: "$42,000", rate: "15%", salary: "$75K", programs: ["CS", "Engineering", "MBA"], match: 78, desc: "The University of Oxford is the oldest university in the English-speaking world and one of the most prestigious globally.", founded: "1096", students: "24,515", acceptance: "15%", deadline: "Jan 6, 2027" },
  utoronto: { name: "University of Toronto", country: "Canada", city: "Toronto", rank: 18, tuition: "$45,000", rate: "22%", salary: "$85K", programs: ["CS", "Engineering", "Data Science"], match: 84, desc: "The University of Toronto is Canada's top-ranked university and a global leader in research and innovation.", founded: "1827", students: "97,000", acceptance: "22%", deadline: "Jan 15, 2027" },
  ethz: { name: "ETH Zurich", country: "Switzerland", city: "Zurich", rank: 7, tuition: "$1,500", rate: "15%", salary: "$90K", programs: ["CS", "Engineering", "Data Science"], match: 88, desc: "ETH Zurich is one of the leading international universities for technology and natural sciences, known for its excellent education and groundbreaking research.", founded: "1855", students: "23,000", acceptance: "15%", deadline: "Dec 15, 2026" },
};

export default function UniversityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const uni = UNIS[id];
  if (!uni) return (
    <div className={styles.page}><div className="container" style={{ textAlign: "center", paddingTop: "4rem" }}>
      <h1>University not found</h1><Link href="/explore" className="btn btn-primary" style={{ marginTop: "1rem" }}>← Back to Explore</Link>
    </div></div>
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/explore" style={{ color: "var(--text-muted)", fontSize: "var(--font-sm)" }}>← Back to Explore</Link>
        <div className={styles.heroSection}>
          <div>
            <h1 className={styles.uniName}>{uni.name}</h1>
            <p className={styles.uniLoc}>📍 {uni.city}, {uni.country} · Rank #{uni.rank}</p>
            <p className={styles.uniDesc}>{uni.desc}</p>
            <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
              {uni.programs.map((p: string) => <span key={p} className="badge badge-primary">{p}</span>)}
            </div>
          </div>
          <div className={styles.matchCircle}>
            <svg viewBox="0 0 120 120" style={{ width: 120, height: 120 }}>
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border-color)" strokeWidth="8" />
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--secondary)" strokeWidth="8"
                strokeDasharray="314" strokeDashoffset={314 - (314 * uni.match / 100)} strokeLinecap="round" transform="rotate(-90 60 60)" />
              <text x="60" y="55" textAnchor="middle" fill="var(--text-primary)" fontSize="24" fontWeight="800">{uni.match}%</text>
              <text x="60" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="10">Match</text>
            </svg>
          </div>
        </div>

        <div className="grid grid-4" style={{ marginBottom: "2rem" }}>
          {[
            { icon: "💰", label: "Tuition/yr", val: uni.tuition },
            { icon: "🎯", label: "Accept Rate", val: uni.acceptance },
            { icon: "💼", label: "Avg Salary", val: `${uni.salary}/yr` },
            { icon: "📅", label: "Deadline", val: uni.deadline },
          ].map((s, i) => (
            <div key={i} className="glass-card" style={{ textAlign: "center", padding: "1.5rem" }}>
              <div style={{ fontSize: "1.5rem" }}>{s.icon}</div>
              <div style={{ fontWeight: 800, fontSize: "1.1rem", margin: "0.5rem 0 0.25rem" }}>{s.val}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-2" style={{ marginBottom: "2rem" }}>
          <div className="glass-card">
            <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>🏫 Quick Facts</h3>
            {[["Founded", uni.founded], ["Students", uni.students], ["Country", uni.country], ["City", uni.city]].map(([l, v], i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border-color)", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--text-muted)" }}>{l}</span><span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
          <div className="glass-card">
            <h3 style={{ fontWeight: 700, marginBottom: "1rem" }}>🚀 Next Steps</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link href="/tools/admission-predictor" className="btn btn-secondary btn-sm" style={{ width: "100%" }}>🔮 Check Admission Chances</Link>
              <Link href="/tools/roi-calculator" className="btn btn-secondary btn-sm" style={{ width: "100%" }}>📊 Calculate ROI</Link>
              <Link href="/tools/timeline" className="btn btn-secondary btn-sm" style={{ width: "100%" }}>📅 Generate Timeline</Link>
              <Link href="/loans" className="btn btn-primary btn-sm" style={{ width: "100%" }}>🏦 Check Loan Options</Link>
            </div>
          </div>
        </div>

        <button className="btn btn-primary btn-lg" style={{ width: "100%" }}>❤️ Add to Wishlist</button>
      </div>
    </div>
  );
}
