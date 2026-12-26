export function SocialEmbed({url,title,platform}:{url:string;title:string;platform:string}) {
 let parsed: URL; try { parsed = new URL(url); } catch { return null; }
 const allowed = ["youtube.com","www.youtube.com","youtu.be","www.instagram.com","instagram.com","www.tiktok.com","tiktok.com"];
 if(!allowed.includes(parsed.hostname)) return null;
 return <figure className="my-8 overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
  <div className="aspect-video"><iframe src={url} title={title} className="h-full w-full" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div>
  <figcaption className="px-4 py-2 text-xs text-charcoal/60">{platform} · {title}</figcaption>
 </figure>;
}
