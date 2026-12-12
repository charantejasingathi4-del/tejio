"use client";

import { useState } from "react";

const features = [
  { icon: "✦", title: "Your AI tutor", text: "Get clear, step-by-step explanations whenever you get stuck.", tag: "LEARN" },
  { icon: "⌘", title: "Practice that adapts", text: "Build confidence with quizzes and practice shaped around your progress.", tag: "PRACTICE" },
  { icon: "↗", title: "Career clarity", text: "Explore skills, projects and practical next steps for your future.", tag: "GROW" },
];

const paths = [
  { icon: "◈", name: "AI & Machine Learning", detail: "From foundations to real-world projects", color: "lavender" },
  { icon: "⌘", name: "Programming & Development", detail: "Learn to code by building", color: "mint" },
  { icon: "◎", name: "Career Readiness", detail: "Prepare for interviews and opportunities", color: "peach" },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function joinWaitlist(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setNotice("Please enter a valid email address.");
      return;
    }
    setNotice("Thanks! The TEJIO AI experience is coming soon.");
  }

  return (
    <main>
      <div className="announcement"><span className="announcement-dot" /> A smarter way to learn is taking shape <span className="announcement-arrow">↗</span></div>
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#" aria-label="TEJIO AI home"><span className="brand-mark">t<span>.</span></span><span>tejio<span className="brand-ai">AI</span></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "✕" : "☰"}</button>
          <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#learning" onClick={() => setMenuOpen(false)}>Learning paths</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Our vision</a>
          </div>
          <a className="nav-cta" href="#get-started">Get early access <span>↗</span></a>
        </nav>
      </header>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="sparkle">✳</span> YOUR LEARNING, REIMAGINED</div>
          <h1>Make your next<br />big thing <span className="gradient-text">happen.</span></h1>
          <p className="hero-sub">A little curiosity can change everything. Learn with an AI companion that helps you understand more, build real skills and move forward with confidence.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#get-started">Start your journey <span>↗</span></a>
            <a className="text-link" href="#experience"><span className="play-icon">▶</span> Explore the experience</a>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>✦</span><span>◉</span><span>⌘</span></div><span>Built for curious minds<br /><strong>Every step counts.</strong></span></div>
        </div>

        <div className="hero-visual" aria-label="Illustration of the TEJIO AI learning dashboard">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="visual-label"><span className="live-dot" /> YOUR SPACE TO GROW</div>
          <div className="dashboard-card">
            <div className="dash-top"><div><span className="dash-kicker">YOUR LEARNING SPACE</span><h3>Good things start<br />with a question.</h3></div><div className="dash-spark">✳</div></div>
            <div className="ai-message"><div className="ai-avatar">t.</div><div><span className="message-label">TEJIO AI · YOUR COMPANION</span><p>Hey there! What would you like to understand today?</p></div></div>
            <div className="suggestion-title">A few places to begin</div>
            <div className="suggestions"><span>✦ Explain a concept</span><span>⌘ Practice coding</span><span>↗ Plan my next step</span></div>
            <div className="fake-input"><span>Ask anything. Start anywhere...</span><b>↑</b></div>
            <div className="dash-footer"><span>✳ Learning at your pace</span><span>EN · తెలుగు</span></div>
          </div>
          <div className="floating-note note-top"><span className="note-icon">✦</span><span><strong>Curiosity welcomed</strong><small>Every question matters</small></span></div>
          <div className="floating-note note-bottom"><span className="progress-ring">↗</span><span><strong>One step at a time</strong><small>Your growth, your pace</small></span></div>
          <div className="visual-caption">A learning companion that grows with you.</div>
        </div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>MADE FOR THE WAY YOU LEARN</span><i /> <span>CURIOUS BEGINNERS</span><i /> <span>AMBITIOUS BUILDERS</span><i /> <span>FUTURE THINKERS</span></div></section>

      <section className="section container" id="experience">
        <div className="section-heading"><div><div className="eyebrow">MORE THAN JUST ANSWERS</div><h2>Turn questions into<br /><span className="gradient-text">possibilities.</span></h2></div><p>Learning should feel personal, practical and full of possibility. TEJIO AI brings the pieces together so you can focus on what matters: moving forward.</p></div>
        <div className="feature-grid">{features.map((item, i) => <article className="feature-card" key={item.title}><div className="feature-top"><span className="feature-icon">{item.icon}</span><span className="feature-tag">{item.tag}</span></div><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="card-index">0{i + 1}</span></article>)}</div>
      </section>

      <section className="learning-section" id="learning"><div className="container learning-inner"><div className="learning-intro"><div className="eyebrow">FIND YOUR NEXT CHAPTER</div><h2>Big goals.<br /><span className="gradient-text">Small steps.</span></h2><p>Explore a direction, build a foundation and keep discovering what you can do.</p><a className="text-link dark-link" href="#get-started">Find your starting point <span>↗</span></a></div><div className="path-list">{paths.map((path, i) => <article className="path-card" key={path.name}><div className={`path-icon ${path.color}`}>{path.icon}</div><div className="path-copy"><span>PATH 0{i + 1}</span><h3>{path.name}</h3><p>{path.detail}</p></div><span className="path-arrow">↗</span></article>)}</div></div></section>

      <section className="vision-section container" id="about"><div className="vision-card"><div className="vision-glow" /><div className="eyebrow">THE TEJIO AI VISION</div><h2>Not just learning<br />for today. <span className="gradient-text">For what’s next.</span></h2><p>From your first question to your next big opportunity, we're building a space where learning, creativity and career growth belong together.</p><div className="vision-pills"><span>✦ Learn</span><span>⌘ Create</span><span>↗ Grow</span><span>◎ Discover</span></div><div className="vision-star">✳</div></div></section>

      <section className="cta-section container" id="get-started"><div className="cta-copy"><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>Stay curious.<br /><span className="gradient-text">Stay in the loop.</span></h2><p>Be among the first to explore a more personal way to learn and grow with TEJIO AI.</p></div><form className="waitlist-form" onSubmit={joinWaitlist}><label htmlFor="email">Get updates as we build</label><div className="email-field"><input id="email" type="email" placeholder="Enter your email address" value={email} onChange={e => setEmail(e.target.value)} required /><button type="submit" aria-label="Join the early access list">↗</button></div><span className="form-note" role="status">{notice || "No spam. Just thoughtful updates from TEJIO AI."}</span></form></section>

      <footer className="footer"><div className="container footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">t<span>.</span></span><span>tejio<span className="brand-ai">AI</span></span></a><span>Learn smarter. Build skills. Become future-ready.</span><span>© {new Date().getFullYear()} TEJIO AI</span></div></footer>
    </main>
  );
}
