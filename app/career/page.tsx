import { AppShell } from "../../components/app-shell";
import { AIChat } from "../../components/ai-chat";
export default function CareerPage() {
  return <AppShell title="Career guidance" subtitle="Build a realistic roadmap from your current skills to your next opportunity."><div className="career-steps"><div><b>01</b><strong>Choose a direction</strong><span>Explore roles and understand the work.</span></div><div><b>02</b><strong>Build foundations</strong><span>Learn core skills and practise consistently.</span></div><div><b>03</b><strong>Show your ability</strong><span>Create projects and prepare for interviews.</span></div></div><AIChat mode="career" placeholder="What role or career goal are you working towards?"/></AppShell>;
}
