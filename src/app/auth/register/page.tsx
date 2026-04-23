"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "../login/page.module.css";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", password: "", degree: "", year: "", countries: [] as string[], programs: [] as string[], budget: "" });
  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));
  const toggleArr = (k: string, v: string) => {
    const arr = (form as any)[k] as string[];
    set(k, arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]);
  };

  return (
    <div className={styles.authPage}>
      <div className={styles.authCard} style={{ maxWidth: 480 }}>
        <div className={styles.authHeader}>
          <h1>{step === 1 ? "Create Account 🚀" : step === 2 ? "Tell Us About You 🎓" : "Your Preferences 🌍"}</h1>
          <p>Step {step} of 3</p>
          <div className="progress-bar" style={{ marginTop: "1rem" }}><div className="progress-fill" style={{ width: `${(step / 3) * 100}%` }} /></div>
        </div>
        {step === 1 && (
          <form onSubmit={e => { e.preventDefault(); setStep(2); }}>
            <button type="button" className={styles.googleBtn}><span>G</span> Sign up with Google</button>
            <div className={styles.divider}><span>or</span></div>
            <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={e => set("name", e.target.value)} placeholder="Your full name" /></div>
            <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={form.email} onChange={e => set("email", e.target.value)} placeholder="you@email.com" /></div>
            <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" value={form.password} onChange={e => set("password", e.target.value)} placeholder="Min 8 characters" /></div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Continue →</button>
          </form>
        )}
        {step === 2 && (
          <form onSubmit={e => { e.preventDefault(); setStep(3); }}>
            <div className="form-group"><label className="form-label">Current Degree</label>
              <select className="form-select" value={form.degree} onChange={e => set("degree", e.target.value)}>
                <option value="">Select</option><option>B.Tech</option><option>B.E.</option><option>B.Sc</option><option>BCA</option><option>B.Com</option><option>BA</option><option>Other</option>
              </select></div>
            <div className="form-group"><label className="form-label">Current Year</label>
              <select className="form-select" value={form.year} onChange={e => set("year", e.target.value)}>
                <option value="">Select</option><option>2nd Year</option><option>3rd Year</option><option>Final Year</option><option>Graduate</option><option>Working Professional</option>
              </select></div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Continue →</button>
          </form>
        )}
        {step === 3 && (
          <form onSubmit={e => { e.preventDefault(); window.location.href = "/dashboard"; }}>
            <div className="form-group"><label className="form-label">Target Countries</label>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {["US", "UK", "Canada", "Germany", "Australia", "Singapore"].map(c => (
                  <button key={c} type="button" onClick={() => toggleArr("countries", c)}
                    className={`badge ${form.countries.includes(c) ? "badge-primary" : "badge-warning"}`}
                    style={{ cursor: "pointer", padding: "0.4rem 0.8rem" }}>{c}</button>
                ))}
              </div></div>
            <div className="form-group"><label className="form-label">Target Programs</label>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {["Computer Science", "Data Science", "Engineering", "MBA", "Finance"].map(p => (
                  <button key={p} type="button" onClick={() => toggleArr("programs", p)}
                    className={`badge ${form.programs.includes(p) ? "badge-primary" : "badge-warning"}`}
                    style={{ cursor: "pointer", padding: "0.4rem 0.8rem" }}>{p}</button>
                ))}
              </div></div>
            <div className="form-group"><label className="form-label">Budget Range (USD/year)</label>
              <select className="form-select" value={form.budget} onChange={e => set("budget", e.target.value)}>
                <option value="">Select</option><option>Under $20,000</option><option>$20,000 - $40,000</option><option>$40,000 - $60,000</option><option>Above $60,000</option>
              </select></div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Launch Dashboard 🚀</button>
          </form>
        )}
        <p className={styles.authFooter}>Already have an account? <Link href="/auth/login">Sign In</Link></p>
      </div>
    </div>
  );
}
