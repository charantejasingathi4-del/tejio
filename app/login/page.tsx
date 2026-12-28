"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createBrowserClient } from "@supabase/ssr";

function supabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? createBrowserClient(url, key) : null;
}

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    const client = supabase();
    if (!client) {
      setMessage("Secure sign-in is not connected yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel → Project Settings → Environment Variables, then redeploy.");
      return;
    }
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await client.auth.signUp({
          email, password,
          options: { data: { full_name: name }, emailRedirectTo: window.location.origin + "/auth/callback" },
        });
        if (error) throw error;
        setMessage("Account request sent. Check your email to confirm your account.");
      } else {
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const requested = new URLSearchParams(window.location.search).get("next");
        const destination = requested?.startsWith("/") && !requested.startsWith("//") ? requested : "/dashboard";
        router.replace(destination);
        router.refresh();
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Unable to continue. Please try again.");
    } finally { setBusy(false); }
  }

  return <main className="auth-shell">
    <header className="auth-top"><Link className="auth-brand" href="/"><b>t.</b> tejio<span>AI</span></Link><Link href="/" className="auth-back">← Home</Link></header>
    <section className="auth-card">
      <div className="auth-kicker">YOUR NEXT CHAPTER STARTS HERE</div>
      <h1>{mode === "signin" ? "Welcome back." : "Create your space."}</h1>
      <p className="auth-sub">One place to learn, practise, build and grow.</p>
      <div className="auth-tabs"><button className={mode === "signin" ? "active" : ""} onClick={() => {setMode("signin");setMessage("");}}>Sign in</button><button className={mode === "signup" ? "active" : ""} onClick={() => {setMode("signup");setMessage("");}}>Create account</button></div>
      <form className="auth-form" onSubmit={submit}>
        {mode === "signup" && <label>Full name<input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" required placeholder="Your name"/></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required placeholder="you@example.com"/></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={6} autoComplete={mode === "signin" ? "current-password" : "new-password"} required placeholder="At least 6 characters"/></label>
        <button className="auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in →" : "Create account →"}</button>
      </form>
      {message && <p className="auth-message" role="status">{message}</p>}
      <p className="auth-foot">Your account is protected by Supabase authentication when configured.</p>
    </section>
  </main>;
}
