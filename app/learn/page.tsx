import Link from "next/link";
import { AppShell } from "../../components/app-shell";
const paths = [
{ title:"Programming foundations", level:"BEGINNER", duration:"Start here", detail:"Variables, conditions, loops, functions, problem solving and clean code.", topics:["Programming basics","Functions and data structures","Debugging and problem solving"] },
{ title:"AI & Machine Learning", level:"BEGINNER → INTERMEDIATE", duration:"Build understanding", detail:"Learn data, machine learning concepts, model evaluation and practical workflows.", topics:["Python for data","ML fundamentals","Model evaluation and projects"] },
{ title:"Generative AI", level:"FOUNDATIONS", duration:"Explore and build", detail:"Understand LLMs, prompting, embeddings, retrieval and AI application patterns.", topics:["LLM basics and prompting","RAG and embeddings","AI application projects"] },
{ title:"Web development", level:"FOUNDATIONS", duration:"Build for the web", detail:"Create responsive interfaces and connect them to real data and APIs.", topics:["HTML, CSS and JavaScript","React and Next.js","APIs and databases"] },
];
export default function LearnPage() {
 return <AppShell title="Learning paths" subtitle="Choose a direction and build your skills one topic at a time."><div className="learning-path-grid">{paths.map((p,i)=><article className="learning-path-card" key={p.title}><div className="path-card-top"><span>PATH 0{i+1}</span><span>{p.level}</span></div><h2>{p.title}</h2><p>{p.detail}</p><div className="topic-list">{p.topics.map(t=><span key={t}>✓ {t}</span>)}</div><Link href="/tutor" className="path-cta">Learn with AI Tutor ↗</Link></article>)}</div><div className="notice-card"><strong>Coming next: saved lessons and course progress</strong><p>These starter paths are available now. Personalised lesson tracking will become active after the database setup is applied.</p></div></AppShell>;
}
