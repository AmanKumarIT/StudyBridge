"use client";
import { useState } from "react";
import styles from "./ChatWidget.module.css";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role:string;content:string}[]>([
    { role: "assistant", content: "Hi! I'm your AI study abroad mentor. How can I help you today? 🎓" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/chat/message", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer demo" },
        body: JSON.stringify({ message: userMsg }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
      } else {
        setMessages(prev => [...prev, { role: "assistant", content: "I can help you with university recommendations, admission predictions, ROI calculations, and loan guidance. What interests you?" }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "I'm your AI mentor! Ask me about universities, admissions, loans, or career planning. 🌟" }]);
    }
    setLoading(false);
  };

  return (
    <>
      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <div className={styles.headerInfo}>
              <div className={styles.avatar}>🤖</div>
              <div><div className={styles.headerTitle}>AI Mentor</div>
              <div className={styles.headerSub}>Online • Powered by AI</div></div>
            </div>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div key={i} className={`${styles.msg} ${m.role === "user" ? styles.user : styles.bot}`}>
                {m.content}
              </div>
            ))}
            {loading && <div className={`${styles.msg} ${styles.bot}`}><span className={styles.dots}>●●●</span></div>}
          </div>
          <div className={styles.inputArea}>
            <input className={styles.input} value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()} placeholder="Ask me anything..." />
            <button className={styles.sendBtn} onClick={sendMessage}>→</button>
          </div>
        </div>
      )}
      <button className={styles.fab} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "✕" : "💬"}
      </button>
    </>
  );
}
