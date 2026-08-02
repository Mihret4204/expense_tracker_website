import { WalletCards } from "lucide-react";
import Link from "next/link";

export function Logo({ href = "/dashboard" }: { href?: string }) {
  return <Link href={href} className="inline-flex items-center gap-2 font-bold tracking-tight text-slate-950" aria-label="BirrFlow home"><span className="grid size-9 place-items-center rounded-xl bg-brand text-white shadow-lg shadow-violet-200"><WalletCards size={19} /></span><span>BirrFlow</span></Link>;
}
