import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
export function Footer() {
 return <footer className="mt-20 border-t border-charcoal/15 bg-champagne px-5 py-12">
  <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
   <div><p className="font-display text-3xl font-bold">Live well. Do less. Be loud.</p><p className="mt-3 max-w-md text-sm">Editorial posh meets unapologetic chaos. A softer landing for a louder life.</p><div className="mt-4 flex gap-4 text-sm"><a href="https://www.tiktok.com/@ayjaymonroe" rel="noopener noreferrer">AyJay Monroe</a><a href="https://www.instagram.com/katherine_withak/" rel="noopener noreferrer">Katherine</a></div></div>
   <div><h2 className="font-display text-2xl">The good stuff, occasionally.</h2><NewsletterForm /></div>
  </div>
  <div className="mx-auto mt-10 flex max-w-7xl flex-wrap gap-5 border-t border-charcoal/15 pt-5 text-xs"><Link href="/about">About</Link><Link href="/privacy">Privacy policy</Link><Link href="/accessibility">Accessibility</Link><span>© {new Date().getFullYear()} Lazy Lifestyle</span></div>
 </footer>;
}
