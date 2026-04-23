"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const UNIS = [
  { id:"mit", name:"MIT", country:"US", city:"Cambridge, MA", rank:1, tuition:"$57,986", rate:"4%", salary:"$130K", programs:["CS","Engineering","Data Science"], match:95 },
  { id:"stanford", name:"Stanford University", country:"US", city:"Stanford, CA", rank:3, tuition:"$56,169", rate:"4%", salary:"$135K", programs:["CS","Engineering","MBA"], match:92 },
  { id:"cmu", name:"Carnegie Mellon", country:"US", city:"Pittsburgh, PA", rank:22, tuition:"$50,100", rate:"13%", salary:"$120K", programs:["CS","Data Science","Finance"], match:87 },
  { id:"gatech", name:"Georgia Tech", country:"US", city:"Atlanta, GA", rank:33, tuition:"$33,020", rate:"20%", salary:"$105K", programs:["CS","Engineering"], match:82 },
  { id:"oxford", name:"University of Oxford", country:"UK", city:"Oxford", rank:4, tuition:"$42,000", rate:"15%", salary:"$75K", programs:["CS","Engineering","MBA"], match:78 },
  { id:"imperial", name:"Imperial College London", country:"UK", city:"London", rank:6, tuition:"$45,000", rate:"14%", salary:"$70K", programs:["CS","Engineering","Data Science"], match:80 },
  { id:"utoronto", name:"University of Toronto", country:"Canada", city:"Toronto", rank:18, tuition:"$45,000", rate:"22%", salary:"$85K", programs:["CS","Engineering","Data Science"], match:84 },
  { id:"ethz", name:"ETH Zurich", country:"Switzerland", city:"Zurich", rank:7, tuition:"$1,500", rate:"15%", salary:"$90K", programs:["CS","Engineering","Data Science"], match:88 },
  { id:"tum", name:"TU Munich", country:"Germany", city:"Munich", rank:28, tuition:"$500", rate:"25%", salary:"$62K", programs:["CS","Engineering"], match:85 },
  { id:"nus", name:"NUS Singapore", country:"Singapore", city:"Singapore", rank:11, tuition:"$30,000", rate:"20%", salary:"$65K", programs:["CS","Engineering","MBA"], match:81 },
  { id:"umelb", name:"University of Melbourne", country:"Australia", city:"Melbourne", rank:14, tuition:"$35,000", rate:"30%", salary:"$72K", programs:["CS","Engineering","MBA"], match:79 },
  { id:"mcgill", name:"McGill University", country:"Canada", city:"Montreal", rank:30, tuition:"$25,000", rate:"40%", salary:"$72K", programs:["CS","Engineering","MBA"], match:83 },
];

const COUNTRIES = ["All","US","UK","Canada","Germany","Australia","Singapore","Switzerland"];

export default function ExplorePage() {
  const [country, setCountry] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = UNIS.filter(u =>
    (country === "All" || u.country === country) &&
    (u.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>Explore Universities 🔍</h1>
        <p className={styles.sub}>AI-matched universities ranked by your profile compatibility</p>
        <div className={styles.filters}>
          <input className="form-input" placeholder="Search universities..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320 }}/>
          <div className={styles.tags}>
            {COUNTRIES.map(c => (
              <button key={c} className={`${styles.tag} ${country === c ? styles.tagActive : ""}`} onClick={() => setCountry(c)}>{c}</button>
            ))}
          </div>
        </div>
        <div className={styles.grid}>
          {filtered.map((u, i) => (
            <div key={i} className={`glass-card ${styles.card}`}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.cardName}>{u.name}</h3>
                  <p className={styles.cardLoc}>📍 {u.city}, {u.country} • Rank #{u.rank}</p>
                </div>
                <div className={styles.matchBadge}>{u.match}%</div>
              </div>
              <div className={styles.programs}>{u.programs.map(p => <span key={p} className="badge badge-primary">{p}</span>)}</div>
              <div className={styles.cardStats}>
                <div><span className={styles.statLabel}>Tuition</span><span className={styles.statVal}>{u.tuition}/yr</span></div>
                <div><span className={styles.statLabel}>Accept Rate</span><span className={styles.statVal}>{u.rate}</span></div>
                <div><span className={styles.statLabel}>Avg Salary</span><span className={styles.statVal}>{u.salary}/yr</span></div>
              </div>
              <Link href={`/explore/${u.id}`} className="btn btn-primary btn-sm" style={{ width: "100%" }}>View Details →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
