"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
export function NewsletterForm() {
 const [email,setEmail]=useState(""); const [message,setMessage]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>) { e.preventDefault(); setBusy(true); setMessage("");
  try { const supabase=createClient(); const {error}=await supabase.from("newsletter_subscribers").insert({email:email.trim().toLowerCase()});
   if(error?.code==="23505") setMessage("You're already on the list. We love a repeat reader.");
   else if(error) throw error; else {setMessage("You're in. Prepare for occasional excellence.");setEmail("");}
  } catch {setMessage("We couldn't save that just now. Please try again.");} finally {setBusy(false);}
 }
 return <form onSubmit={submit} className="mt-4 flex max-w-xl flex-col gap-3 sm:flex-row"><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" className="min-w-0 flex-1 rounded-full border border-charcoal/20 bg-white px-5 py-3"/><button disabled={busy} className="rounded-full bg-charcoal px-6 py-3 font-bold text-white hover:bg-pink-700 disabled:opacity-50">{busy?"Joining…":"Count me in"}</button>{message&&<p role="status" className="self-center text-sm">{message}</p>}</form>;
}
