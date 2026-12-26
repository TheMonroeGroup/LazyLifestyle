"use client";
import { useState } from "react";
export function SquareCheckoutForm({productId}:{productId:string}) {
 const [busy,setBusy]=useState(false); const [error,setError]=useState("");
 async function checkout() { setBusy(true); setError(""); try {
  const response=await fetch("/api/square/checkout",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({productId})});
  const data=await response.json(); if(!response.ok) throw new Error(data.error||"Checkout unavailable.");
  if(data.url) window.location.assign(data.url); else throw new Error("Checkout link was not returned.");
 } catch(e) {setError(e instanceof Error?e.message:"Checkout failed.");} finally {setBusy(false);} }
 return <div><button onClick={checkout} disabled={busy} className="rounded-full bg-charcoal px-5 py-3 font-bold text-white">{busy?"Preparing checkout…":"Buy direct"}</button>{error&&<p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}</div>;
}
