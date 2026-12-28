import { AppShell } from "../../components/app-shell";
import { AIChat } from "../../components/ai-chat";
export default function TutorPage() {
  return <AppShell title="AI Tutor" subtitle="A patient learning companion for concepts, examples and questions."><div className="workspace-grid"><div><div className="info-card"><span className="info-icon">✦</span><h3>Learn at your pace</h3><p>Ask follow-up questions, request simpler explanations, or work through a problem step by step.</p></div><div className="info-card"><span className="info-icon mint">⌘</span><h3>Make it practical</h3><p>Ask for examples, mini exercises, analogies and real-world applications.</p></div></div><AIChat mode="tutor" placeholder="What would you like to understand today?"/></div></AppShell>;
}
