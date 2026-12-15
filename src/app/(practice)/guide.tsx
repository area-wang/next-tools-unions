import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import type { Technique } from "./techniques";
import { tools } from "../catalog";
import "./practice.css";

type Step = [diagram: React.ReactNode, title: string, detail: string];

export function Guide({ path, intro, steps, note, children }: {
  path: string;
  intro: string;
  steps: Step[];
  note: string;
  children: React.ReactNode;
}) {
  const health = tools.filter(tool => tool.category === "健康");
  const { name, icon: Icon, color } = health.find(tool => tool.href === path)!;
  return <div className="practice">
    <div className="mb-6 flex items-center gap-4">
      <div className={"tile " + color}><Icon size={29}/></div>
      <div>
        <h1 className="text-2xl font-bold">{name}</h1>
        <p className="mt-1 text-sm text-slate-600">{intro}</p>
      </div>
    </div>
    <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
      <section className="practice-panel" aria-label="互动练习">{children}</section>
      <aside className="practice-panel flex flex-col gap-5">
        <h2 className="text-lg font-bold">练习步骤</h2>
        <ol className="flex flex-1 flex-col justify-around gap-5">
          {steps.map(([diagram, title, detail], index) => <li className="flex items-center gap-4" key={title}>
            <div className="diagram" aria-hidden="true">{diagram}</div>
            <div>
              <h3 className="mb-1 font-semibold"><span className="mr-2 text-sm text-blue-600">0{index + 1}</span>{title}</h3>
              <p className="text-sm leading-6 text-slate-600">{detail}</p>
            </div>
          </li>)}
        </ol>
        <div className="flex gap-2 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          <Info size={17} className="mt-1 shrink-0"/><p>{note}</p>
        </div>
      </aside>
    </div>
    <nav aria-label="其他健康工具" className="mt-6 flex flex-wrap items-center gap-3 text-sm">
      <span className="text-slate-500">其他健康练习</span>
      {health.filter(t => t.href !== path).map(({ href, name, icon: Symbol }) =>
        <Link href={href} key={href} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 hover:border-blue-400">
          <Symbol size={17}/>{name}<ArrowUpRight size={15}/>
        </Link>)}
    </nav>
  </div>;
}

export function Posture() {
  return <svg viewBox="0 0 90 86" fill="none" stroke="#22446c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 25v31h41M19 56v21m29-21v21M10 78h70" stroke="#819fbf"/>
    <path d="M24 45h28q9 0 9 10v18H49V58H32q-8 0-8-8Z" fill="#347ce1"/>
    <path d="M49 72h12l9 5H49Z" fill="white"/>
    <path d="M24 20h10v9l7 19H22V31q0-6 2-11" fill="#70d6bf"/>
    <path d="M31 30l6 11 15 5q3 4-2 5l-19-4-6-11" fill="#ffdbb7"/>
    <path d="M22 15a9 9 0 0 1 18-1l2 4h-3q0 8-9 6l-7-4Z" fill="#ffdbb7"/>
    <path d="M23 21Q13 5 30 4q9-1 11 6l-10 3-4 8Z" fill="#244c78"/>
    <path d="M36 16h.3M66 34V10m-6 6 6-6 6 6" stroke="#158775"/>
  </svg>;
}

export function Diagram({ action }: { action: Technique["steps"][number][0] }) {
  if (action === "sit") return <Posture/>;
  if (action === "belly" || action === "shoulder") return (
    <svg viewBox="0 0 90 86" fill="none" stroke="#22446c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M36 8v10l-12 4q-9 2-9 15l6 40h48l6-40q0-13-9-15l-12-4V8" fill="#88ddcc"/>
      <path d="M36 8v10l-5 2q14 17 28 0l-5-2V8" fill="#ffdfbe"/>
      {action === "belly" ? <>
        <path d="M15 38l3 13 22-9 11 1q4-1 1-5l-16-4-11 5v-6M73 54l-2 16-26-2-10-5q-2-4 3-4l12 1 13-1 1-11" fill="#ffdfbe"/>
        <path d="M10 56v18m-5-6 5 6 5-6M5 62l5-6 5 6" stroke="#08776b"/>
      </> : <>
        <path d="M25 39v37m40-37v37" />
        <path d="M9 17v17m-6-6 6 6 6-6m66-11v17m-6-6 6 6 6-6" stroke="#08776b" strokeWidth="3"/>
      </>}
    </svg>
  );
  if (action === "hand") return (
    <svg viewBox="0 0 90 86" fill="none" stroke="#22446c" strokeWidth="2.5" strokeLinecap="round">
      <path d="M11 73h67" stroke="#08776b" strokeWidth="5"/>
      <path d="M12 52l23-16q7-5 14 0l15 9q5 5-2 7l-15-5 29 9q7 4 0 8H38l-17 3" fill="#ffdfbe"/>
      <path d="M32 26q-5-5 0-10t0-9m13 19q-5-5 0-10t0-9m13 19q-5-5 0-10t0-9" stroke="#ca641e"/>
    </svg>
  );
  return <svg viewBox="0 0 90 86" fill="none" stroke="#22446c" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 79q8-17 6-24Q-3 14 25 10q21-4 24 21l7 10-7 2q0 5-2 7 4 14-11 13v15" fill="#ffdfbe"/>
    <path d="M17 55Q-9 13 22 6q20-5 28 11-9 6-20 6l-5 17q-6-8-10 1 0 8 7 8Z" fill="#325984"/>
    <path d="M36 33q4 3 8 0M40 50h8"/>
    {action === "purse" ? <>
      <path d="M44 48l9 1-1 3-8 1" fill="#ffdfbe"/>
      <path d="M59 51h24m-6-5 6 5-6 5" stroke="#078778"/>
    </> : action === "vowel" ? <>
      <ellipse cx="47" cy="51" rx="4" ry="5" fill="#b85b5b"/>
      <path d="M64 50V30l15-4v19" stroke="#08776b" strokeWidth="3"/>
      <path d="M64 50a5 4 0 1 1-10 0 5 4 0 0 1 10 0m15-5a5 4 0 1 1-10 0 5 4 0 0 1 10 0" fill="#08776b" stroke="none"/>
    </> : action === "hum" ? <path d="M56 44q5 6 0 12m9-18q10 12 0 24m9-30q15 18 0 36" stroke="#078778" strokeWidth="3"/>
      : action === "in" ? <path d="M84 24Q69 24 62 39m-1-10 1 10 10-2" stroke="#2268d5" strokeWidth="3"/>
      : <path d="M55 50Q70 50 81 61m-1-11 1 11-11 1" stroke="#078778" strokeWidth="3"/>}
  </svg>;
}
