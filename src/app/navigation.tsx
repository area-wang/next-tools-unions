"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Toolbox, Star, ArrowLeft } from "lucide-react";
import { tools } from "./catalog";

export default function Navigation() {
  const path = usePathname();
  const current = tools.find(t => t.href === path);
  return <>
    <header className="border-b border-slate-200 bg-white">
      <nav className="shell flex h-17 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-black tracking-tight">
          <span className="grid size-9 place-items-center rounded-xl bg-blue-600 text-white"><Toolbox size={23}/></span>工具狂
        </Link>
        <Link href="/?favorites=1" className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-blue-50">
          <Star size={17} className="text-amber-500" fill="#ffda69"/>我的收藏
        </Link>
      </nav>
    </header>
    {current && <div className="shell flex items-center gap-3 pt-6 text-sm text-slate-500">
      <Link href="/" className="flex items-center gap-1 hover:text-blue-600"><ArrowLeft size={16}/>全部工具</Link>
      <span>/</span>{current.category}<span>/</span>{current.name}
    </div>}
  </>;
}
