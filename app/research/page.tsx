import { AppShell } from "../../components/app-shell";
import { AIChat } from "../../components/ai-chat";
export default function ResearchPage() {
  return <AppShell title="AI Research" subtitle="Explore a topic, organise your thinking and develop stronger research questions."><div className="research-guidance"><div className="info-card"><span className="info-icon">◎</span><h3>Research responsibly</h3><p>Use TEJIO AI to brainstorm, outline, compare concepts and generate search terms. Verify claims against original papers and trusted sources.</p></div><div className="info-card"><span className="info-icon mint">↗</span><h3>No invented citations</h3><p>Ask for keywords and paper-selection criteria. Always check publication details and source links yourself.</p></div></div><AIChat mode="research" placeholder="Enter a research topic or question..."/></AppShell>;
}
