import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "./logo";

export function Footer() {
  return <footer className="border-t border-slate-200 bg-white"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-4"><div><Logo /><p className="mt-4 max-w-xs text-sm leading-6 text-muted">Your calm, capable companion for managing money in Ethiopia and beyond.</p></div><div><h2 className="text-sm font-bold">Explore</h2><div className="mt-4 grid gap-3 text-sm text-muted"><Link href="/dashboard">Dashboard</Link><Link href="/transactions/new">Add transaction</Link><Link href="/history">Transaction history</Link></div></div><div><h2 className="text-sm font-bold">Contact</h2><ul className="mt-4 grid gap-3 text-sm text-muted"><li className="flex gap-2"><Mail size={16} />info@birrflow.com</li><li className="flex gap-2"><Phone size={16} />+251 900 000 000</li><li className="flex gap-2"><MapPin size={16} />Addis Ababa, Ethiopia</li></ul></div><div><h2 className="text-sm font-bold">Made for momentum</h2><p className="mt-4 text-sm leading-6 text-muted">Build better money habits, one clear decision at a time.</p></div></div><div className="border-t border-slate-100 px-5 py-5 text-center text-xs text-muted">© {new Date().getFullYear()} BirrFlow. Made in Ethiopia.</div></footer>;
}
