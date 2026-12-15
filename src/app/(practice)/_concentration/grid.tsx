"use client";

import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { makeGrid } from "../session";

export default function Grid() {
  const [size, setSize] = useState(3);
  const [cells, setCells] = useState<number[]>([]);
  const [target, setTarget] = useState(1);
  const [misses, setMisses] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [started, setStarted] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const active = started !== null;
  const complete = target > size * size;
  const time = (elapsed / 1000).toFixed(2) + " 秒";

  useEffect(() => {
    if (started === null) return;
    const id = window.setInterval(() => setElapsed(performance.now() - started), 50);
    return () => window.clearInterval(id);
  }, [started]);

  function start() {
    setCells(makeGrid(size));
    setTarget(1);
    setWrong(null);
    setMisses(0);
    setElapsed(0);
    setStarted(performance.now());
  }

  function pick(n: number, clickedAt: number) {
    if (started === null) return;
    if (n !== target) {
      setWrong(n);
      setMisses(misses + 1);
      return;
    }
    if (target === cells.length) {
      setElapsed(clickedAt - started);
      setStarted(null);
    }
    setTarget(target + 1);
    setWrong(null);
  }

  return <div className="air">
    <div className="pace-options">
      <div role="group" aria-label="方格大小">
        {[3,4,5].map(n => <button key={n} disabled={active} aria-pressed={size === n}
          onClick={() => { setSize(n); setTarget(1); setCells([]); }}>{n} × {n}</button>)}
      </div>
    </div>
    {active || complete ? <>
      <div className="flex justify-between text-sm tabular-nums">
        <strong className="text-blue-700">{complete ? "已完成" : "请找 " + target}</strong>
        <span>误点 {misses} 次</span><span>{time}</span>
      </div>
      <div className="mx-auto my-4 grid max-w-88 gap-1.5" style={{gridTemplateColumns: "repeat(" + size + ", 1fr)"}}>
        {cells.map(n => <button key={n} disabled={n < target} onClick={event => pick(n, event.timeStamp)}
          className={"aspect-square touch-manipulation rounded-xl text-xl font-semibold tabular-nums sm:text-2xl " +
            (n < target ? "bg-teal-50 text-teal-700" : n === wrong ? "bg-orange-100 text-orange-800" : "bg-blue-50 hover:bg-blue-100")}>{n}</button>)}
      </div>
      <p role="status" className="text-center text-sm text-slate-600">
        {complete ? `完成 ${cells.length} 格，用时 ${time}，误点 ${misses} 次` :
          wrong ? `刚才点了 ${wrong}，请找 ${target}` : `下一个数字是 ${target}`}
      </p>
    </> : <div className="drill-stage bg-blue-50 text-blue-900">
      <div aria-hidden="true" className="grid w-44 grid-cols-3 gap-2 text-xl font-bold">
        {[4,8,2,6,1,9,7,3,5].map(n => <span key={n} className={"grid aspect-square place-items-center rounded-xl " + (n === 1 ? "bg-blue-600 text-white" : "bg-white")}>{n}</span>)}
      </div>
      <p>示例图 · 本轮从 1 找到 {size * size}</p>
    </div>}
    <div className="actions">
      <button onClick={start}>{active || complete ? <RotateCcw size={17}/> : <Play size={17}/>}
        {active ? "重新开始" : complete ? "再练一次" : "开始练习"}</button>
      {active && <button onClick={() => {setStarted(null); setCells([]);}}>结束练习</button>}
    </div>
  </div>;
}
