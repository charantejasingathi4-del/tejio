"use client";
import { useEffect, useState } from "react";
import { AppShell } from "../../components/app-shell";
export default function ProfilePage(){
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);
 useEffect(()=>{let live=true;fetch("/api/profile").then(async r=>{const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not load profile.");if(live){setName(d.profile?.full_name||"");setEmail(d.profile?.email||"");}}).catch(e=>live&&setStatus(e.message));return()=>{live=false}},[]);
 async function save(e:React.FormEvent){e.preventDefault();setBusy(true);setStatus("");try{const r=await fetch("/api/profile",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({full_name:name})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not save profile.");setStatus("Profile updated successfully.");}catch(e){setStatus(e instanceof Error?e.message:"Could not save profile.");}finally{setBusy(false)}}
 return <AppShell title="My profile" subtitle="Manage the basic details connected to your TEJIO AI account."><form className="profile-card" onSubmit={save}><div className="profile-avatar">{name?name[0].toUpperCase():"T"}</div><label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" maxLength={80}/></label><label>Email address<input value={email} disabled/></label><button className="primary-link" disabled={busy||!name.trim()}>{busy?"Saving…":"Save profile →"}</button>{status&&<p className="profile-status">{status}</p>}</form></AppShell>;
}
