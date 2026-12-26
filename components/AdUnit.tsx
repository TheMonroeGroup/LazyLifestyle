"use client";
import { useEffect } from "react";
export function AdUnit({slot,format="auto"}:{slot:string;format?:string}) {
 const client = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID;
 useEffect(()=>{ if(client && slot) { try { (window as Window & {adsbygoogle?:unknown[]}).adsbygoogle = (window as Window & {adsbygoogle?:unknown[]}).adsbygoogle || []; ((window as Window & {adsbygoogle:unknown[]}).adsbygoogle).push({}); } catch {} } },[client,slot]);
 if(!client) return process.env.NODE_ENV==="development"?<div className="my-8 rounded-xl border border-dashed border-sage p-4 text-center text-xs text-charcoal/60">Advertisement placement · configure AdSense to activate</div>:null;
 return <ins className="adsbygoogle my-8 block min-h-24" style={{display:"block"}} data-ad-client={client} data-ad-slot={slot} data-ad-format={format} data-full-width-responsive="true" aria-label="Advertisement" />;
}
