"use client";

import { useState, useSyncExternalStore } from "react";
import { History, Trash2 } from "lucide-react";
import { historyLimit, parseScores, percentage, type Score, type Mode, type Level } from "./logic";

const key = "tool-memory-scores-v1";

function read() {
  try { return localStorage.getItem(key) ?? "[]"; }
  catch { return null; }
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("memory-saved", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("memory-saved", update);
  };
}

function write(scores: Score[]) {
  try {
    localStorage.setItem(key, JSON.stringify(scores.slice(0, historyLimit)));
    window.dispatchEvent(new Event("memory-saved"));
    return true;
  } catch { return false; }
}

export function saveScore(score: Score) {
  const raw = read();
  return raw !== null && write([score, ...parseScores(raw)]);
}

export function Records({mode, level}: {mode: Mode; level: Level}) {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  function selected(s: Score) { return s.mode === mode && s.level === level; }
  const scores = parseScores(raw).filter(selected);

  function clear() {
    if (!window.confirm(`确定删除「${mode} · ${level}」的所有本机成绩吗？其他分组会保留。`)) return;
    const latest = read();
    setError(latest === null || !write(parseScores(latest).filter(s => !selected(s))));
  }

  return <section className="mt-6 border-t border-slate-200 pt-5" aria-label="训练记录">
    <div className="flex items-center justify-between gap-2">
      <h2 className="flex items-center gap-2 font-bold"><History size={18}/>训练记录</h2>
      <span className="text-sm text-slate-600">{mode} · {level}</span>
    </div>
    {raw === null ? <p role="alert">浏览器存储不可用，无法保存记录。</p> :
      scores.length === 0 ? <p className="mt-3 text-sm text-slate-500">这个分组还没有记录，完成一组后会显示在这里。</p> : <>
        <div className="my-3 flex flex-wrap justify-between gap-2 rounded-xl bg-teal-50 p-3 text-sm text-teal-900">
          <span>已练 {scores.length} 组</span>
          <span>最近 {percentage(scores[0])}%</span>
          <span>最高 {Math.max(...scores.map(percentage))}%</span>
        </div>
        <ol>
          {scores.slice(0, expanded ? scores.length : 3).map((score, i) =>
            <li key={i} className="flex flex-wrap justify-between gap-1 py-2 text-sm tabular-nums">
              <time className="text-slate-600">{new Date(score.timestamp).toLocaleString("zh-CN", {
                year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false,
              })}</time>
              <span>{score.perfect} 题全对</span>
              <b>{percentage(score)}%</b>
            </li>)}
        </ol>
        <div className="mt-2 flex items-center text-sm">
          {scores.length > 3 && <button onClick={() => setExpanded(!expanded)} className="text-blue-700">{expanded ? "收起" : "查看全部"}</button>}
          <button onClick={clear} className="ml-auto flex items-center gap-1 py-2 text-slate-500 hover:text-rose-700">
            <Trash2 size={15}/>清除本组记录</button>
        </div>
      </>}
    {error && <p role="alert">清除失败，请检查浏览器存储设置。</p>}
    <p className="mt-2 text-xs leading-5 text-slate-500">全部模式合计保留最近 {historyLimit} 组，仅在当前浏览器可见。</p>
  </section>;
}
