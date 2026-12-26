import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
const categories=["life","relationships","fashion","entertainment","politics"];
export const revalidate=60;
export default async function CategoryPage({params}:{params:{category:string}}) {
 const category=params.category.toLowerCase(); if(!categories.includes(category)) notFound();
 const supabase=await createClient(); const {data:posts}=await supabase.from("posts").select("id,title,slug,excerpt,author_name,cover_image,cover_image_alt,published_at").eq("category",category).eq("status","published").order("published_at",{ascending:false});
 return <div className="mx-auto max-w-7xl px-5 py-16"><p className="text-xs font-bold uppercase tracking-widest text-pink-700">The Lazy Lifestyle edit</p><h1 className="mt-3 font-display text-6xl font-bold capitalize">{category}</h1><p className="mt-4 max-w-xl text-charcoal/70">Thoughtful takes, useful finds, and the occasional lovingly unhinged opinion.</p><div className="mt-12 grid gap-6 md:grid-cols-3">{(posts||[]).map(p=><article key={p.id} className="overflow-hidden rounded-2xl bg-white">{p.cover_image?<img src={p.cover_image} alt={p.cover_image_alt} className="aspect-[4/3] w-full object-cover"/>:<div className="aspect-[4/3] bg-champagne"/>}<div className="p-5"><p className="text-xs uppercase text-sage">{p.author_name}</p><h2 className="mt-2 font-display text-2xl font-bold"><Link href={`/posts/${p.slug}`}>{p.title}</Link></h2><p className="mt-2 text-sm">{p.excerpt}</p></div></article>)}</div>{!posts?.length&&<p className="mt-12 rounded-2xl bg-champagne p-8">We're working on this section. The good stories are coming.</p>}</div>;
}
