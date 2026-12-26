"use client";
import { createClient } from "@/utils/supabase/client";
export function SignOutButton(){async function signOut(){await createClient().auth.signOut();window.location.href="/"}return <button onClick={signOut} className="rounded-full border border-charcoal px-5 py-3 text-sm font-bold">Sign out</button>}
