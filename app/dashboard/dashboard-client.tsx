"use client";

import { useState } from "react";
import Link from "next/link";

type ChatMessage = { role: "user" | "assistant"; content: string };

const tracks = [
  { title: "AI & Machine Learning", detail: "Build foundations, then create practical projects", tag: "START LEARNING", icon: "✦" },
  { title: "Programming & Development", detail: "Strengthen coding and problem-solving skills", tag: "BUILD SKILLS", icon: "⌘" },
  { title: "Career Readiness", detail: "Prepare your portfolio, resume and interviews", tag: "GROW", icon: "↗" },
];

export default function DashboardClient({ name, email }: { name: string; email: string }) {
  const [language, setLanguage] = useState<"English" | "తెలుగు">("English");
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function askTutor(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = prompt.trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user" as const, content: text }];
    setMessages(next);
    setPrompt("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, language }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The tutor could not respond.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f6ff] text-slate-900">
      <header className="border-b border-violet-100 bg-white/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-2xl font-black tracking-tight">tejio<span className="text-violet-600">AI</span></Link>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-500 sm:block">{email}</span>
            <form action="/auth/signout" method="post"><button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold hover:bg-slate-50">Sign out</button></form>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-[1fr_390px]">
        <section>
          <div className="rounded-[2rem] bg-gradient-to-br from-[#29205d] via-[#5140a5] to-[#8b75ed] p-8 text-white shadow-xl shadow-violet-200 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-violet-200">Your learning space</p>
            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Welcome back, {name}.</h1>
            <p className="mt-3 max-w-xl text-violet-100">Every big achievement starts with one question. Learn at your pace, practise with purpose and keep moving forward.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#tutor" className="rounded-full bg-white px-5 py-3 text-sm font-bold text-violet-800">Ask your AI tutor ↗</a>
              <a href="#paths" className="rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white">Explore learning paths</a>
            </div>
          </div>

          <div className="mt-9 flex items-end justify-between gap-4">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-violet-600">Your next chapter</p><h2 className="mt-2 text-2xl font-bold">Learning paths</h2></div>
            <span className="text-sm text-slate-500">Choose a direction to begin</span>
          </div>
          <div id="paths" className="mt-5 grid gap-4 md:grid-cols-3">
            {tracks.map((track) => <article key={track.title} className="rounded-3xl border border-violet-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-100 text-xl text-violet-700">{track.icon}</div>
              <p className="mt-5 text-[10px] font-bold tracking-[.18em] text-violet-600">{track.tag}</p>
              <h3 className="mt-2 text-lg font-bold">{track.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">{track.detail}</p>
            </article>)}
          </div>

          <section className="mt-8 rounded-3xl border border-violet-100 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-violet-600">A simple way to grow</p>
            <h2 className="mt-2 text-xl font-bold">Your weekly learning rhythm</h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["Learn a concept", "Practise a skill", "Build something", "Reflect & improve"].map((item, index) => <div key={item} className="rounded-2xl bg-[#f7f6ff] p-4"><span className="text-xs font-bold text-violet-500">0{index + 1}</span><p className="mt-2 text-sm font-semibold">{item}</p></div>)}
            </div>
          </section>
        </section>

        <aside id="tutor" className="h-fit overflow-hidden rounded-3xl border border-violet-100 bg-white shadow-sm">
          <div className="bg-[#29205d] p-6 text-white">
            <p className="text-xs font-bold tracking-[.2em] text-violet-200">TEJIO AI COMPANION</p>
            <h2 className="mt-2 text-2xl font-bold">Your AI tutor</h2>
            <p className="mt-2 text-sm text-violet-100">Ask questions, understand concepts and learn step by step.</p>
            <div className="mt-4 flex gap-2">
              {(["English", "తెలుగు"] as const).map((item) => <button key={item} onClick={() => setLanguage(item)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${language === item ? "bg-white text-violet-900" : "border border-white/30 text-white"}`}>{item}</button>)}
            </div>
          </div>
          <div className="flex min-h-[280px] max-h-[440px] flex-col gap-3 overflow-y-auto p-4">
            {messages.length === 0 && <div className="rounded-2xl bg-violet-50 p-4 text-sm leading-6 text-slate-600">Hi {name}! 👋 Try asking: <b>“Explain machine learning with a real-life example.”</b></div>}
            {messages.map((message, index) => <div key={index} className={`max-w-[92%] whitespace-pre-wrap rounded-2xl p-3 text-sm leading-6 ${message.role === "user" ? "ml-auto bg-violet-600 text-white" : "bg-slate-100 text-slate-700"}`}>{message.content}</div>)}
            {busy && <p className="text-sm text-violet-600">TEJIO is thinking…</p>}
            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{error}</p>}
          </div>
          <form onSubmit={askTutor} className="border-t border-slate-100 p-4">
            <label htmlFor="tutor-prompt" className="sr-only">Ask TEJIO AI</label>
            <textarea id="tutor-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder={language === "English" ? "Ask anything you want to learn..." : "మీకు ఏమి నేర్చుకోవాలో అడగండి..."} rows={3} maxLength={4000} className="w-full resize-none rounded-2xl border border-slate-200 p-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100" />
            <button disabled={busy || !prompt.trim()} className="mt-2 w-full rounded-full bg-violet-600 px-4 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{busy ? "Please wait…" : "Ask TEJIO ↗"}</button>
            <p className="mt-2 text-center text-[10px] text-slate-400">AI can make mistakes. Verify important information.</p>
          </form>
        </aside>
      </div>
    </main>
  );
}
