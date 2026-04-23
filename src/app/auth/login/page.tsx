"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <div className={styles.authPage}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <h1>Welcome Back 👋</h1>
          <p>Sign in to continue your journey</p>
        </div>
        <button className={styles.googleBtn}>
          <span>G</span> Continue with Google
        </button>
        <div className={styles.divider}><span>or</span></div>
        <form onSubmit={e => e.preventDefault()}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Sign In →</button>
        </form>
        <p className={styles.authFooter}>Don&apos;t have an account? <Link href="/auth/register">Sign Up</Link></p>
      </div>
    </div>
  );
}
