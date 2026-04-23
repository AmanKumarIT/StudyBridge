"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🌉</span>
          <span className={styles.logoText}>StudyBridge</span>
        </Link>

        <div className={`${styles.links} ${mobileOpen ? styles.open : ""}`}>
          <Link href="/explore" className={styles.link}>Explore</Link>
          <Link href="/tools/roi-calculator" className={styles.link}>ROI Calculator</Link>
          <Link href="/tools/admission-predictor" className={styles.link}>Admission Predictor</Link>
          <Link href="/loans" className={styles.link}>Loans</Link>
          <Link href="/dashboard" className={styles.link}>Dashboard</Link>
        </div>

        <div className={styles.actions}>
          <Link href="/auth/login" className="btn btn-secondary btn-sm">Log In</Link>
          <Link href="/auth/register" className="btn btn-primary btn-sm">Get Started</Link>
        </div>

        <button className={styles.hamburger} onClick={() => setMobileOpen(!mobileOpen)}>
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
