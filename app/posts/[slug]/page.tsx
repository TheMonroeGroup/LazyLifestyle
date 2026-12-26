import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { AdUnit } from "@/components/AdUnit";
import { SocialEmbed } from "@/components/SocialEmbed";
import Link from "next/link";
export const revalidate=60;
export default async function PostPage({params}:{params:{slug:string}}) {
 const supabase=await createClient(); const {data:post}=await supabase.from("posts").select("*").eq("slug",params.slug).eq("status","published").maybeSingle(); if(!post) notFound();
 const blocks=Array.isArray(post.content)?post.content:[];
 return <article className="mx-auto max-w-4xl px-5 py-14"><Link href={`/${post.category}`} className="text-xs font-bold uppercase tracking-widest text-pink-700">← {post.category}</Link><p className="mt-8 text-xs font-bold uppercase tracking-widest text-sage">{post.author_name}</p><h1 className="mt-3 font-display text-5xl font-bold leading-tight md:text-7xl">{post.title}</h1><p className="mt-5 text-xl text-charcoal/70">{post.excerpt}</p>{post.cover_image&&<img src={post.cover_image} alt={post.cover_image_alt} className="mt-10 max-h-[560px] w-full rounded-3xl object-cover"/>}<div className="prose prose-lg mx-auto mt-12 max-w-3xl">{blocks.map((b:any,i:number)=>b.type==="heading"?<h2 key={i}>{b.text}</h2>:b.type==="video"?<div key={i}><SocialEmbed url={b.url} title={b.title||"Embedded video"} platform={b.platform||"Video"}/></div>:<p key={i}>{b.text}</p>)}</div><AdUnit slot="article-mid-content"/><div className="mt-12 rounded-2xl bg-champagne p-7"><h2 className="font-display text-3xl font-bold">Mentioned in this post</h2><p className="mt-2 text-sm">Explore the products and shortcuts in our Lazy Lifesavers edit.</p><Link href="/store" className="mt-4 inline-block font-bold underline">Browse Lazy Lifesavers →</Link></div></article>;
}
