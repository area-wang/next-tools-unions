"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Search, Star, X } from "lucide-react";
import { categories, tools } from "./catalog";

const storageKey = "tool-stars";
let memory: string | undefined;

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("stars-change", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("stars-change", update);
  };
}

function writeStars(next: string[]) {
    const raw = JSON.stringify(next);
    try {
      localStorage.setItem(storageKey, raw);
      memory = undefined;
    } catch { memory = raw; }
    window.dispatchEvent(new Event("stars-change"));
}

function readStars() {
  if (memory !== undefined) return memory;
  try { return localStorage.getItem(storageKey) ?? "[]"; }
  catch { return "[]"; }
}

function parseStars(raw: string): string[] {
  try {
    const ids = JSON.parse(raw);
    return Array.isArray(ids) ? ids : [];
  } catch { return []; }
}

function Directory({ favorites }: { favorites: boolean }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("全部工具");
  const saved = parseStars(useSyncExternalStore(subscribe, readStars, () => "[]"));
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && document.activeElement !== search.current) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  function toggle(id: string) {
    const next = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
    writeStars(next);
  }
  const visible = tools.filter(t => (!favorites || saved.includes(t.href)) &&
    (active === "全部工具" || active === t.category) &&
    [t.name, t.description, t.keywords, t.category].join(" ").toLowerCase().includes(query.trim().toLowerCase()));

  return <>
    <section className="hero">
      <h1>{favorites ? "我的收藏" : "你的日常工具箱"}</h1>
      <p>{favorites ? "收藏保存在当前浏览器中" : "算一笔生活账，或给自己一分钟放松。"}</p>
      <div className="search">
        <Search size={21}/>
        <input aria-label="搜索工具" ref={search} placeholder="搜索工具，如房贷、呼吸…" value={query} onChange={e => setQuery(e.target.value)}/>
        {query ? <button aria-label="清空搜索" onClick={() => {setQuery(""); search.current?.focus();}}><X size={19}/></button> : <kbd className="hidden sm:block">/</kbd>}
      </div>
    </section>
    <div className="filters" aria-label="工具分类" role="group">
      {categories.map(({ name, icon: Icon }) => {
        const soon = name !== "全部工具" && !tools.some(t => t.category === name);
        return <button key={name} disabled={soon} aria-pressed={active === name} onClick={() => setActive(name)}>
          <Icon size={18}/>{name}{soon && <small>筹备中</small>}
        </button>;
      })}
    </div>
    <div className="mb-4 flex items-center gap-3">
      <h2 className="text-xl font-bold">{favorites ? "我的收藏" : query.trim() ? "搜索结果" : active === "全部工具" ? active : active + "工具"}</h2>
      <span aria-live="polite" className="text-sm text-slate-500">共 {visible.length} 个</span>
      {favorites && <Link className="ml-auto text-sm text-blue-700" href="/">返回全部工具</Link>}
    </div>
    {memory !== undefined && <p role="status">浏览器存储不可用，刷新后收藏将失效。</p>}
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {visible.map(({href, name, icon: Icon, description, category, color}) => {
        const starred = saved.includes(href);
        return <article key={href} className="tool">
          <Link href={href}>
            <span className={"tile " + color}><Icon size={30} strokeWidth={1.9}/></span>
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
              <span className="tag">{category}</span>
            </div>
            <ArrowUpRight className="arrow" size={19}/>
          </Link>
          <button aria-label={`收藏${name}`} aria-pressed={starred} onClick={() => toggle(href)}>
            <Star size={21} fill={starred ? "#ffda69" : "none"}/>
          </button>
        </article>;
      })}
    </div>
    {!visible.length && <div className="rounded-2xl bg-white p-10 text-center">
      <p>{favorites && !tools.some(t => saved.includes(t.href)) ? "还没有收藏，点击工具卡片上的星标即可收藏。" : "没有找到符合条件的工具。"}</p>
      <button className="mt-4 text-blue-700" onClick={() => {setQuery(""); setActive("全部工具");}}>清除筛选</button>
    </div>}
  </>;
}

function View() {
  const favorites = useSearchParams().get("favorites") === "1";
  return <Directory key={String(favorites)} favorites={favorites}/>;
}

export default function Home() {
  return <Suspense fallback={<Directory favorites={false}/>}><View/></Suspense>;
}
