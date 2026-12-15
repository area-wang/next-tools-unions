"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Hourglass, Play, RotateCcw, Zap, Timer, CircleAlert, Trophy } from "lucide-react";
import { reactionStats } from "../session";

type Phase = "ready" | "waiting" | "go" | "early" | "interrupted" | "result" | "done";
const count = 5;

export default function Signal() {
  const [phase, setPhase] = useState<Phase>("ready");
  const [times, setTimes] = useState<number[]>([]);
  const [early, setEarly] = useState(0);
  const onset = useRef(0);
  const stats = reactionStats(times);
  const live = phase === "waiting" || phase === "go";

  useEffect(() => {
    if (phase !== "waiting") return;
    let frame = 0;
    const delay = window.setTimeout(() => {
      frame = requestAnimationFrame(() => {
        if (document.hidden) return;
        // Commit the visual signal in the same frame as the starting timestamp.
        flushSync(() => setPhase("go"));
        onset.current = performance.now();
      });
    }, 1500 + Math.random() * 2500);
    return () => {
      window.clearTimeout(delay);
      cancelAnimationFrame(frame);
    };
  }, [phase]);

  useEffect(() => {
    if (!live) return;
    function interrupt() {
      if (document.hidden) setPhase("interrupted");
    }
    document.addEventListener("visibilitychange", interrupt);
    return () => document.removeEventListener("visibilitychange", interrupt);
  }, [live]);

  function reset() {
    setTimes([]);
    setEarly(0);
    setPhase("ready");
  }

  function press() {
    if (phase === "waiting") {
      setEarly(early + 1);
      setPhase("early");
    } else if (phase === "go") {
      const ms = Math.round(performance.now() - onset.current);
      setTimes([...times, ms]);
      setPhase(times.length + 1 === count ? "done" : "result");
    } else {
      if (phase === "done") reset();
      setPhase("waiting");
    }
  }

  const [Icon, title, detail] = ({
    ready: [Play, "点击开始", "等待绿色信号出现"],
    waiting: [Hourglass, "请等待", "现在先别点"],
    go: [Zap, "现在点击", "按下训练区或空格键"],
    early: [CircleAlert, "抢点了", "本次不计时，点击重试"],
    interrupted: [CircleAlert, "本次已中断", "回到页面后点击重试"],
    result: [Timer, times.at(-1) + " 毫秒", "点击开始下一次"],
    done: [Trophy, "五次完成", "点击再练一轮"],
  } as const)[phase];

  return <>
    <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
      <span>有效点击 {times.length} / {count} · 抢点 {early} 次</span>
      <button className="flex items-center gap-1 text-blue-700" onClick={reset}><RotateCcw size={15}/>重置</button>
    </div>
    <button className={"drill-stage w-full touch-manipulation select-none " + (phase === "go" ? "bg-teal-700 text-white" :
      phase === "waiting" || phase === "early" ? "bg-orange-50 text-orange-900" : "bg-blue-50 text-blue-900")}
      onPointerDown={event => { if (event.isPrimary && event.button === 0) press(); }}
      onKeyDown={event => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          if (!event.repeat) press();
        }
      }}
      onClick={event => { if (event.detail === 0) press(); }}>
      <Icon size={46}/>
      <strong role="status" className="text-3xl">{title}</strong>
      <span className="text-sm">{detail}</span>
    </button>
    <ol className="mt-5 grid grid-cols-5 gap-1.5 text-center text-sm tabular-nums" aria-label="每次用时（毫秒）">
      {Array.from({length: count}, (_, i) =>
        <li className="rounded-lg bg-slate-50 py-2" key={i}>
          <div className="mb-1 text-xs text-slate-500">第 {i + 1} 次</div>
          <b>{times[i] ?? "—"}</b>
        </li>)}
    </ol>
    <p className="mt-3 text-center text-sm text-slate-600">{!stats || phase !== "done" ? "单位为毫秒，数值越小反应越快" :
      `最快 ${stats.best} · 平均 ${stats.average} · 中位数 ${stats.median} 毫秒`}</p>
  </>;
}
