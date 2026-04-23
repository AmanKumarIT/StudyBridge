"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./page.module.css";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  tools?: string[];
}

const SUGGESTIONS = [
  "What are my chances at Stanford MS CS?",
  "Compare MIT vs CMU for Data Science",
  "Help me plan my application timeline",
  "What's the ROI for an MBA in Canada?",
  "How do I write a strong SOP?",
  "Which universities have the highest scholarship rates?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your AI Study Abroad Mentor 🎓\n\nI can help you with:\n\n• **University recommendations** based on your profile\n• **Admission predictions** with personalized insights\n• **ROI calculations** for different programs\n• **Application guidance** — SOPs, LORs, timelines\n• **Loan & financial planning** advice\n\nWhat would you like to explore?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");

    const userMsg: Message = { role: "user", content: msg, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/chat/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${localStorage.getItem("sb_token") || "demo"}` },
        body: JSON.stringify({ message: msg }),
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: "assistant", content: data.response, timestamp: new Date(), tools: data.tools_used }]);
      } else {
        throw new Error("API unavailable");
      }
    } catch {
      // Fallback contextual response when API is down
      const responses: Record<string, string> = {
        stanford: "Based on typical competitive profiles, **Stanford MS CS** admits students with:\n\n• **GPA:** 3.7+/4.0 (or 9.0+/10)\n• **GRE:** 328+ (Q: 168+, V: 160+)\n• **Research:** 1-2 published papers preferred\n• **Work Experience:** 1-3 years at top tech companies\n\nUse the **Admission Predictor** tool for a precise probability based on your profile! 🎯",
        roi: "Here's a quick **ROI breakdown** for popular destinations:\n\n| Country | Avg Cost | Avg Salary | Break-even |\n|---------|----------|------------|------------|\n| 🇺🇸 US | $80K | $110K | 1-2 years |\n| 🇬🇧 UK | $50K | $65K | 2-3 years |\n| 🇨🇦 Canada | $45K | $80K | 1-2 years |\n| 🇩🇪 Germany | $5K | $60K | <1 year |\n\nUse the **ROI Calculator** for personalized projections! 📊",
        sop: "Here are **5 key tips** for a strong Statement of Purpose:\n\n1. **Hook** — Open with a compelling personal story\n2. **Why this field?** — Connect your academic journey to your goals\n3. **Why this university?** — Show specific program knowledge\n4. **Research fit** — Mention professors whose work excites you\n5. **Future vision** — Articulate clear post-graduation goals\n\n✨ I can review your SOP draft — just paste it here!",
        default: "That's a great question! Here's what I'd suggest:\n\n1. Start by completing your **profile** on StudyBridge to get personalized recommendations\n2. Use the **Admission Predictor** to assess your chances at target universities\n3. Run the **ROI Calculator** to compare financial outcomes\n4. Generate an **Application Timeline** to stay on track\n\nWould you like help with any of these? 🌟",
      };
      const key = Object.keys(responses).find(k => msg.toLowerCase().includes(k)) || "default";
      setMessages(prev => [...prev, { role: "assistant", content: responses[key], timestamp: new Date() }]);
    }
    setLoading(false);
  };

  return (
    <div className={styles.chatPage}>
      <aside className={styles.sidebar}>
        <div className={styles.sideHeader}>
          <h3 style={{ fontWeight: 700 }}>💬 AI Mentor</h3>
          <span className={styles.onlineBadge}>● Online</span>
        </div>
        <div className={styles.sideSection}>
          <h4 className={styles.sideLabel}>Quick Actions</h4>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} className={styles.suggestBtn} onClick={() => sendMessage(s)}>{s}</button>
          ))}
        </div>
        <div className={styles.sideSection}>
          <h4 className={styles.sideLabel}>Tools Available</h4>
          <div className={styles.toolList}>
            <div className={styles.toolItem}>🔍 University Search</div>
            <div className={styles.toolItem}>📊 ROI Calculator</div>
            <div className={styles.toolItem}>🔮 Admission Predictor</div>
            <div className={styles.toolItem}>🏦 Loan Eligibility</div>
            <div className={styles.toolItem}>📅 Timeline Generator</div>
          </div>
        </div>
      </aside>

      <main className={styles.chatMain}>
        <div className={styles.chatMessages} ref={chatRef}>
          {messages.map((m, i) => (
            <div key={i} className={`${styles.messageBubble} ${m.role === "user" ? styles.userMsg : styles.botMsg}`}>
              {m.role === "assistant" && <div className={styles.avatar}>🤖</div>}
              <div className={styles.messageContent}>
                <div className={styles.messageText} dangerouslySetInnerHTML={{
                  __html: m.content
                    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
                    .replace(/\n/g, "<br/>")
                    .replace(/\|(.+)\|/g, (match) => `<code>${match}</code>`)
                }} />
                <div className={styles.messageTime}>
                  {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  {m.tools && m.tools.length > 0 && (
                    <span className={styles.toolsUsed}> · Used: {m.tools.join(", ")}</span>
                  )}
                </div>
              </div>
              {m.role === "user" && <div className={styles.avatarUser}>👤</div>}
            </div>
          ))}
          {loading && (
            <div className={`${styles.messageBubble} ${styles.botMsg}`}>
              <div className={styles.avatar}>🤖</div>
              <div className={styles.messageContent}>
                <div className={styles.typingIndicator}>
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.inputArea}>
          <div className={styles.inputWrapper}>
            <input
              className={styles.chatInput}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && sendMessage()}
              placeholder="Ask about universities, admissions, loans, or career planning..."
            />
            <button className={styles.sendButton} onClick={() => sendMessage()} disabled={loading || !input.trim()}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
          <p className={styles.disclaimer}>AI mentor provides general guidance. Always verify details with official sources.</p>
        </div>
      </main>
    </div>
  );
}
