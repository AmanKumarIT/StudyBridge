import Link from "next/link";
import styles from "./page.module.css";

const FEATURES = [
  { icon: "🧭", title: "AI Career Navigator", desc: "Get personalized university recommendations powered by semantic AI matching across 25+ global universities." },
  { icon: "📊", title: "ROI Calculator", desc: "Calculate your return on investment with 5-year salary projections, break-even analysis, and EMI planning." },
  { icon: "🔮", title: "Admission Predictor", desc: "AI-powered admission probability scoring with SHAP insights on what strengthens or weakens your application." },
  { icon: "🏦", title: "Smart Loan Finder", desc: "Compare education loan offers from 5+ lenders with eligibility scoring and instant pre-approval estimates." },
  { icon: "📅", title: "Timeline Generator", desc: "Auto-generate week-by-week application roadmaps from test prep to visa interview." },
  { icon: "💬", title: "AI Mentor Chat", desc: "24/7 conversational AI mentor with context-aware guidance across your entire study abroad journey." },
];

const STATS = [
  { value: "25+", label: "Top Universities" },
  { value: "5+", label: "Loan Partners" },
  { value: "98%", label: "Accuracy Rate" },
  { value: "24/7", label: "AI Mentor" },
];

export default function LandingPage() {
  return (
    <div className={styles.landing}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroBadge}>🚀 AI-Powered Student Platform</div>
          <h1 className={styles.heroTitle}>
            From Discovery to Your<br />
            <span className="text-gradient">Dream University</span>
          </h1>
          <p className={styles.heroSub}>
            One platform. Personalized AI guidance. Transparent financing.<br />
            Built for the next generation of Indian students going global.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/auth/register" className="btn btn-primary btn-lg">Get Started Free →</Link>
            <Link href="/explore" className="btn btn-secondary btn-lg">Explore Universities</Link>
          </div>
          <div className={styles.heroStats}>
            {STATS.map((s, i) => (
              <div key={i} className={styles.heroStat}>
                <div className={styles.heroStatValue}>{s.value}</div>
                <div className={styles.heroStatLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={`section ${styles.features}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>
            Everything You Need, <span className="text-gradient">Powered by AI</span>
          </h2>
          <p className={styles.sectionSub}>Six intelligent tools working together to transform your study abroad journey</p>
          <div className="grid grid-3">
            {FEATURES.map((f, i) => (
              <div key={i} className={`glass-card ${styles.featureCard}`} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={`section ${styles.howItWorks}`}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Your Journey, <span className="text-gradient">Simplified</span></h2>
          <div className={styles.steps}>
            {["Create Your Profile", "Get AI Recommendations", "Plan & Apply", "Secure Financing"].map((step, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.stepNum}>{i + 1}</div>
                <h3 className={styles.stepTitle}>{step}</h3>
                <div className={styles.stepLine} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={`section ${styles.ctaSection}`}>
        <div className="container text-center">
          <h2 className={styles.ctaTitle}>Ready to Bridge the Gap?</h2>
          <p className={styles.ctaSub}>Join thousands of students who found their dream university with StudyBridge</p>
          <Link href="/auth/register" className="btn btn-primary btn-lg">Start Your Journey →</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div>
              <div className={styles.footerLogo}>🌉 StudyBridge</div>
              <p className={styles.footerDesc}>AI-powered study abroad platform for Indian students.</p>
            </div>
            <div>
              <h4 className={styles.footerHead}>Tools</h4>
              <Link href="/explore" className={styles.footerLink}>University Explorer</Link>
              <Link href="/tools/roi-calculator" className={styles.footerLink}>ROI Calculator</Link>
              <Link href="/tools/admission-predictor" className={styles.footerLink}>Admission Predictor</Link>
            </div>
            <div>
              <h4 className={styles.footerHead}>Resources</h4>
              <Link href="/loans" className={styles.footerLink}>Education Loans</Link>
              <Link href="/tools/timeline" className={styles.footerLink}>Timeline Planner</Link>
              <Link href="/chat" className={styles.footerLink}>AI Mentor</Link>
            </div>
          </div>
          <div className={styles.footerBottom}>© 2026 StudyBridge. Built with AI ❤️</div>
        </div>
      </footer>
    </div>
  );
}
