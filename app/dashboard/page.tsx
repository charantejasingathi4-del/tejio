import Link from "next/link";
import { AppShell } from "../../components/app-shell";

const actions = [
  { href: "/tutor", icon: "✦", title: "Ask your AI tutor", text: "Understand difficult concepts with step-by-step help.", tone: "lavender" },
  { href: "/learn", icon: "◈", title: "Explore learning paths", text: "Build skills through structured topics and projects.", tone: "mint" },
  { href: "/practice", icon: "⌘", title: "Test your knowledge", text: "Practise with quick quizzes and review your answers.", tone: "peach" },
  { href: "/career", icon: "↗", title: "Plan your career", text: "Turn your goal into a practical action plan.", tone: "blue" },
];
export default function DashboardPage() {
  return <AppShell title="Your learning space" subtitle="A clear place to learn, practise and make progress.">
    <section className="welcome-banner"><div><span>WELCOME TO YOUR NEXT CHAPTER</span><h2>Curiosity looks good on you.</h2><p>Pick one small thing to learn today. Your future is built one step at a time.</p><Link href="/tutor" className="primary-link">Start with a question ↗</Link></div><div className="welcome-art">✳</div></section>
    <div className="section-title-row"><div><span className="page-kicker">YOUR TOOLKIT</span><h2>Where would you like to begin?</h2></div></div>
    <div className="action-grid">{actions.map(a=><Link href={a.href} key={a.href} className="action-card"><span className={`action-icon ${a.tone}`}>{a.icon}</span><span className="action-arrow">↗</span><h3>{a.title}</h3><p>{a.text}</p><b>Open workspace →</b></Link>)}</div>
    <section className="dashboard-note"><span>✦ A NOTE FOR TODAY</span><h3>You don't need to know everything to get started.</h3><p>Choose a question, try a small exercise, or explore a new topic. Consistency matters more than perfection.</p></section>
  </AppShell>;
}
