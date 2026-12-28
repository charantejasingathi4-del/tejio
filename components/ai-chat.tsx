"use client";

import { FormEvent, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };
export function AIChat({ mode = "tutor", placeholder = "Ask a question..." }: { mode?: string; placeholder?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(e?: FormEvent) {
    e?.preventDefault();
    const value = input.trim();
    if (!value || busy) return;
    const next = [...messages, { role: "user" as const, content: value }];
    setMessages(next); setInput(""); setBusy(true); setError("");
    try {
      const response = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, messages: next, sessionId }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "AI request failed.");
      setSessionId(data.sessionId || sessionId);
      setMessages([...next, { role: "assistant", content: data.answer }]);
    } catch (err) {
      setMessages(messages);
      setInput(value);
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally { setBusy(false); }
  }

  function newChat() {
    if (busy) return;
    setMessages([]);
    setSessionId(null);
    setError("");
    setInput("");
  }

  return <section className="chat-panel">
    <div className="chat-head"><div className="chat-avatar">t.</div><div><strong>TEJIO AI</strong><span>Learning companion · {mode}</span></div><button type="button" onClick={newChat} disabled={busy}>New chat</button><span className="online-dot">● Online</span></div>
    <div className="chat-messages">
      {messages.length === 0 && <div className="chat-welcome"><span>✦</span><h3>Every great idea starts with a question.</h3><p>Ask for an explanation, a worked example, a study plan or help getting unstuck.</p><div className="prompt-chips">{["Explain a concept simply","Give me a practical example","Create a 7-day learning plan"].map(x=><button key={x} onClick={()=>setInput(x)}>{x}</button>)}</div></div>}
      {messages.map((m,i)=><div key={i} className={`chat-message ${m.role}`}><div className="message-role">{m.role === "user" ? "YOU" : "TEJIO AI"}</div><p>{m.content}</p></div>)}
      {busy && <div className="chat-message assistant"><div className="message-role">TEJIO AI</div><p className="typing">Thinking through your question…</p></div>}
      {error && <div className="chat-error">{error}</div>}
    </div>
    <form className="chat-compose" onSubmit={send}><textarea value={input} onChange={e=>setInput(e.target.value)} placeholder={placeholder} rows={2} maxLength={12000} /><button disabled={busy || !input.trim()}>{busy ? "…" : "Send ↗"}</button></form>
    <small className="chat-disclaimer">Chat messages are saved to your account. AI can make mistakes; verify important information.</small>
  </section>;
}
