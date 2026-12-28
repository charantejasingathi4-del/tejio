"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

const nav = [
  { href: "/dashboard", label: "Overview", icon: "⌂" },
  { href: "/tutor", label: "AI Tutor", icon: "✦" },
  { href: "/learn", label: "Learning paths", icon: "◈" },
  { href: "/practice", label: "Practice & tests", icon: "⌘" },
  { href: "/career", label: "Career guidance", icon: "↗" },
  { href: "/research", label: "AI Research", icon: "◎" },
  { href: "/profile", label: "My profile", icon: "◉" },
];

export function AppShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    const supabase = createBrowserClient(url, key);
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.replace("/login");
      else setEmail(data.user.email || "");
    });
  }, [router]);

  async function signOut() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (url && key) await createBrowserClient(url, key).auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return <div className="app-layout">
    <aside className={`app-sidebar ${menu ? "sidebar-open" : ""}`}>
      <Link href="/" className="app-brand"><b>t.</b><span>tejio<em>AI</em></span></Link>
      <div className="sidebar-label">YOUR WORKSPACE</div>
      <nav>{nav.map(item => <Link key={item.href} href={item.href} onClick={() => setMenu(false)} className={pathname === item.href ? "active" : ""}><span>{item.icon}</span>{item.label}</Link>)}</nav>
      <div className="sidebar-bottom"><div className="sidebar-tip"><span>✳</span><strong>Keep growing.</strong><small>Every small step adds up.</small></div><button onClick={signOut} className="signout">↪ Sign out</button></div>
    </aside>
    <main className="app-main">
      <header className="app-topbar"><button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu">☰</button><div><span className="topbar-eyebrow">TEJIO AI WORKSPACE</span><strong>{title}</strong></div><div className="user-chip"><span className="user-avatar">{email ? email.slice(0,1).toUpperCase() : "T"}</span><span>{email || "Student account"}</span></div></header>
      <div className="app-content"><div className="page-heading"><div><span className="page-kicker">YOUR NEXT CHAPTER</span><h1>{title}</h1><p>{subtitle}</p></div></div>{children}</div>
    </main>
  </div>;
}
