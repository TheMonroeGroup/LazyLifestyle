import Link from "next/link";
import { createClient } from "@/utils/supabase/server";
const links = [["Life","/life"],["Relationships","/relationships"],["Fashion","/fashion"],["Entertainment","/entertainment"],["Politics","/politics"],["Lazy Lifesavers","/store"],["Community","/community"],["About","/about"]];
export async function Navbar() {
  let user = null;
  try { const supabase = await createClient(); const result = await supabase.auth.getUser(); user = result.data.user; } catch {}
  return <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-cream/95 backdrop-blur">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4">
      <Link href="/" className="font-display text-2xl font-bold tracking-tight">Lazy <span className="text-chaos">Lifestyle.</span></Link>
      <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold uppercase tracking-wider">
        {links.map(([name,href])=><Link key={href} href={href} className="hover:text-pink-700">{name}</Link>)}
      </nav>
      <Link href={user?"/profile":"/signin"} className="rounded-full border border-charcoal px-4 py-2 text-sm font-semibold">{user?"Your profile":"Sign in"}</Link>
    </div>
  </header>;
}
