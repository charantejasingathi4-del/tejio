"use client";
import { useEffect, useState } from "react";
import { AppShell } from "../../components/app-shell";
const questions = [
{q:"Which Python data type stores key-value pairs?",o:["List","Tuple","Dictionary","Set"],a:2,e:"A dictionary stores data as key-value pairs."},
{q:"Which SQL command is used to retrieve records?",o:["INSERT","SELECT","UPDATE","DELETE"],a:1,e:"SELECT retrieves data from one or more database tables."},
{q:"What does API commonly stand for?",o:["Application Programming Interface","Advanced Program Install","Applied Process Integration","Application Protocol Internet"],a:0,e:"An API defines how software components communicate."},
{q:"Which metric is the fraction of correct predictions?",o:["Recall","Precision","Accuracy","F1 only"],a:2,e:"Accuracy is correct predictions divided by total predictions."},
{q:"Which structure follows FIFO order?",o:["Stack","Queue","Tree","Graph"],a:1,e:"A queue follows first-in, first-out order."},
];
type Attempt={id:string;quiz_key:string;score:number;total:number;completed_at:string};
export default function PracticePage() {
 const [index,setIndex]=useState(0);const [choice,setChoice]=useState<number|null>(null);const [score,setScore]=useState(0);const [done,setDone]=useState(false);const [attempts,setAttempts]=useState<Attempt[]>([]);const [saveStatus,setSaveStatus]=useState("");
 const q=questions[index];
 useEffect(()=>{fetch("/api/practice/attempts").then(r=>r.ok?r.json():null).then(d=>{if(d?.attempts)setAttempts(d.attempts)}).catch(()=>{})},[]);
 async function finish(finalScore:number){setDone(true);try{const r=await fetch("/api/practice/attempts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({quiz_key:"quick-knowledge-check",score:finalScore,total:questions.length})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not save result.");setAttempts(a=>[d.attempt,...a]);setSaveStatus("Result saved to your account.");}catch(e){setSaveStatus(e instanceof Error?e.message:"Result could not be saved.");}}
 function next(){const finalScore=score+(choice===q.a?1:0);setScore(finalScore);if(index===questions.length-1){void finish(finalScore);}else{setIndex(i=>i+1);setChoice(null);}}
 function reset(){setIndex(0);setChoice(null);setScore(0);setDone(false);setSaveStatus("");}
 return <AppShell title="Practice & tests" subtitle="Short checks to help you recall and apply what you learn."><div className="quiz-card"><div className="quiz-top"><span>QUICK KNOWLEDGE CHECK</span><span>{done?questions.length:index+1} / {questions.length}</span></div><div className="quiz-progress"><i style={{width:`${done?100:((index+1)/questions.length)*100}%`}}/></div>{done?<div className="quiz-result"><span className="result-icon">✦</span><h2>You completed the check.</h2><strong>{score} / {questions.length}</strong><p>Review the explanations and keep practising to strengthen your understanding.</p><p>{saveStatus}</p><button onClick={reset}>Try again ↻</button></div>:<><h2>{q.q}</h2><div className="quiz-options">{q.o.map((option,i)=><button key={option} className={choice===i?"selected":""} onClick={()=>setChoice(i)}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>{choice!==null&&<div className={choice===q.a?"quiz-feedback correct":"quiz-feedback"}>{choice===q.a?"Correct! ":"Not quite. "}{q.e}</div>}<button className="quiz-next" disabled={choice===null} onClick={next}>{index===questions.length-1?"Finish check":"Next question →"}</button></>}</div><section className="notice-card"><strong>Your recent practice attempts</strong>{attempts.length?attempts.slice(0,8).map(a=><p key={a.id}>{a.quiz_key.replaceAll("-"," ")} · {a.score}/{a.total} · {new Date(a.completed_at).toLocaleDateString()}</p>):<p>Your completed quizzes will appear here after you sign in.</p>}</section></AppShell>;
}
