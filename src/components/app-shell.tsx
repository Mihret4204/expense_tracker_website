"use client";
import { Menu, Plus, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Footer } from "./footer";
import { Logo } from "./logo";

const links = [{ href: "/dashboard", label: "Overview" }, { href: "/transactions/new", label: "Add transaction" }, { href: "/history", label: "History" }, { href: "/about", label: "About" }];
export function AppShell({ children }: { children: React.ReactNode }) {
 const path = usePathname(); const [open, setOpen] = useState(false);
 return <div className="min-h-screen bg-surface"><header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur"><nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8"><Logo /><button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-slate-700 md:hidden" aria-expanded={open} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button><div className="hidden items-center gap-1 md:flex">{links.map(link => <Link key={link.href} href={link.href} className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${path === link.href ? "bg-violet-50 text-brand" : "text-muted hover:bg-slate-50 hover:text-ink"}`}>{link.label}</Link>)}<Link href="/transactions/new" className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-dark"><Plus size={16} />Add</Link></div></nav>{open && <div className="border-t border-slate-100 bg-white px-5 pb-4 pt-2 md:hidden">{links.map(link => <Link onClick={() => setOpen(false)} key={link.href} href={link.href} className={`block rounded-lg px-3 py-3 text-sm font-semibold ${path === link.href ? "bg-violet-50 text-brand" : "text-muted"}`}>{link.label}</Link>)}</div>}</header><main>{children}</main><Footer /></div>;
}
