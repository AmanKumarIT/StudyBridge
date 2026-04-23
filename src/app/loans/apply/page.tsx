"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const PARTNERS: Record<string, string> = {
  "hdfc-credila": "HDFC Credila",
  "sbi-education": "SBI Education Loan",
  "prodigy-finance": "Prodigy Finance",
  "mpower-finance": "MPOWER Financing",
  "auxilo-finserve": "Auxilo Finserve",
};

function LoanApplyContent() {
  const searchParams = useSearchParams();
  const partnerId = searchParams.get("partner") || "hdfc-credila";
  const partnerName = PARTNERS[partnerId] || "HDFC Credila";

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", dob: "", pan: "",
    university: "", program: "", intake: "Fall 2026", loanAmount: 3000000,
    income: 800000, employment: "Salaried", coName: "", coRelation: "", coIncome: 0,
  });
  const set = (k: string, v: any) => setForm(p => ({ ...p, [k]: v }));

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", paddingTop: "calc(var(--navbar-height) + 4rem)", textAlign: "center" }}>
        <div className="container" style={{ maxWidth: 600 }}>
          <div className="glass-card" style={{ padding: "3rem", textAlign: "center" }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🎉</div>
            <h2 style={{ fontWeight: 800, marginBottom: "0.5rem" }}>Application Submitted!</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Your loan application with {partnerName} has been submitted. You&apos;ll receive a confirmation email shortly.</p>
            <div className="glass-card" style={{ textAlign: "left", marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border-color)", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Application ID</span>
                <span style={{ fontWeight: 700 }}>SB-{Date.now().toString().slice(-8)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border-color)", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Lender</span>
                <span style={{ fontWeight: 700 }}>{partnerName}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", borderBottom: "1px solid var(--border-color)", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Amount</span>
                <span style={{ fontWeight: 700 }}>₹{(form.loanAmount / 100000).toFixed(1)}L</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0", fontSize: "0.9rem" }}>
                <span style={{ color: "var(--text-muted)" }}>Status</span>
                <span className="badge badge-warning">Under Review</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <Link href="/dashboard" className="btn btn-primary">Go to Dashboard</Link>
              <Link href="/loans" className="btn btn-secondary">View More Loans</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", paddingTop: "calc(var(--navbar-height) + 2rem)", paddingBottom: "4rem" }}>
      <div className="container" style={{ maxWidth: 700 }}>
        <h1 style={{ fontSize: "var(--font-3xl)", fontWeight: 900, marginBottom: "0.5rem" }}>Loan Application 📝</h1>
        <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>Applying with <strong style={{ color: "var(--primary-light)" }}>{partnerName}</strong></p>

        {/* Progress */}
        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem" }}>
          {["Personal Info", "Program Details", "Financial Info", "Review"].map((s, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center" }}>
              <div style={{ height: 4, borderRadius: 2, background: step > i ? "var(--primary)" : "var(--border-color)", marginBottom: "0.5rem", transition: "background 0.3s" }} />
              <span style={{ fontSize: "var(--font-xs)", color: step > i ? "var(--primary-light)" : "var(--text-muted)" }}>{s}</span>
            </div>
          ))}
        </div>

        <div className="glass-card" style={{ padding: "2rem" }}>
          {step === 1 && (
            <form onSubmit={e => { e.preventDefault(); setStep(2); }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>👤 Personal Details</h3>
              <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" value={form.name} onChange={e => set("name", e.target.value)} placeholder="As on PAN card" required /></div>
              <div className="grid grid-2">
                <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" value={form.email} onChange={e => set("email", e.target.value)} required /></div>
                <div className="form-group"><label className="form-label">Phone</label><input className="form-input" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+91 XXXXX XXXXX" required /></div>
              </div>
              <div className="grid grid-2">
                <div className="form-group"><label className="form-label">Date of Birth</label><input className="form-input" type="date" value={form.dob} onChange={e => set("dob", e.target.value)} required /></div>
                <div className="form-group"><label className="form-label">PAN Number</label><input className="form-input" value={form.pan} onChange={e => set("pan", e.target.value)} placeholder="ABCDE1234F" required /></div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "1rem" }}>Continue →</button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={e => { e.preventDefault(); setStep(3); }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>🎓 Program Details</h3>
              <div className="form-group"><label className="form-label">University Name</label><input className="form-input" value={form.university} onChange={e => set("university", e.target.value)} placeholder="e.g. Stanford University" required /></div>
              <div className="grid grid-2">
                <div className="form-group"><label className="form-label">Program</label><input className="form-input" value={form.program} onChange={e => set("program", e.target.value)} placeholder="e.g. MS Computer Science" required /></div>
                <div className="form-group"><label className="form-label">Intake</label>
                  <select className="form-select" value={form.intake} onChange={e => set("intake", e.target.value)}>
                    <option>Fall 2026</option><option>Spring 2027</option><option>Fall 2027</option>
                  </select>
                </div>
              </div>
              <div className="form-group"><label className="form-label">Loan Amount Required (₹)</label><input className="form-input" type="number" value={form.loanAmount} onChange={e => set("loanAmount", +e.target.value)} required /></div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Continue →</button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={e => { e.preventDefault(); setStep(4); }}>
              <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>💰 Financial Details</h3>
              <div className="grid grid-2">
                <div className="form-group"><label className="form-label">Annual Family Income (₹)</label><input className="form-input" type="number" value={form.income} onChange={e => set("income", +e.target.value)} required /></div>
                <div className="form-group"><label className="form-label">Employment Type</label>
                  <select className="form-select" value={form.employment} onChange={e => set("employment", e.target.value)}>
                    <option>Salaried</option><option>Self-Employed</option><option>Retired</option>
                  </select>
                </div>
              </div>
              <h4 style={{ fontWeight: 600, margin: "1.5rem 0 1rem", color: "var(--text-secondary)" }}>Co-Applicant Details (Optional)</h4>
              <div className="grid grid-2">
                <div className="form-group"><label className="form-label">Co-Applicant Name</label><input className="form-input" value={form.coName} onChange={e => set("coName", e.target.value)} /></div>
                <div className="form-group"><label className="form-label">Relationship</label>
                  <select className="form-select" value={form.coRelation} onChange={e => set("coRelation", e.target.value)}>
                    <option value="">Select</option><option>Parent</option><option>Spouse</option><option>Sibling</option><option>Guardian</option>
                  </select>
                </div>
              </div>
              <div style={{ display: "flex", gap: "1rem" }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(2)}>← Back</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Review Application →</button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div>
              <h3 style={{ fontWeight: 700, marginBottom: "1.5rem" }}>📋 Review & Submit</h3>
              {[
                ["Full Name", form.name], ["Email", form.email], ["Phone", form.phone],
                ["University", form.university], ["Program", form.program], ["Intake", form.intake],
                ["Loan Amount", `₹${(form.loanAmount / 100000).toFixed(1)}L`], ["Family Income", `₹${(form.income / 100000).toFixed(1)}L/yr`],
                ["Lender", partnerName],
              ].map(([label, value], i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "0.6rem 0", borderBottom: "1px solid var(--border-color)", fontSize: "0.9rem" }}>
                  <span style={{ color: "var(--text-muted)" }}>{label}</span>
                  <span style={{ fontWeight: 600 }}>{value}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(3)}>← Edit</button>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setSubmitted(true)}>Submit Application 🚀</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LoanApplyPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh", paddingTop: "calc(var(--navbar-height) + 4rem)", textAlign: "center" }}>Loading...</div>}>
      <LoanApplyContent />
    </Suspense>
  );
}
