"use client";
import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { AppShell } from "../../components/app-shell";
export default function ProfilePage(){
 const [name,setName]=useState("");const [email,setEmail]=useState("");const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);
 useEffect(()=>{const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!u||!k)return;createBrowserClient(u,k).auth.getUser().then(({data})=>{if(data.user){setEmail(data.user.email||"");setName(data.user.user_metadata?.full_name||"");}})},[]);
 async function save(e:React.FormEvent){e.preventDefault();const u=process.env.NEXT_PUBLIC_SUPABASE_URL,k=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!u||!k)return;setBusy(true);setStatus("");const {error}=await createBrowserClient(u,k).auth.updateUser({data:{full_name:name}});setStatus(error?error.message:"Profile updated.");setBusy(false);}
 return <AppShell title="My profile" subtitle="Manage the basic details connected to your TEJIO AI account."><form className="profile-card" onSubmit={save}><div className="profile-avatar">{name?name[0].toUpperCase():"T"}</div><label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label><label>Email address<input value={email} disabled/></label><button className="primary-link" disabled={busy}>{busy?"Saving…":"Save profile →"}</button>{status&&<p className="profile-status">{status}</p>}</form></AppShell>;
}
