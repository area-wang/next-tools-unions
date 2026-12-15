"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Play, RotateCcw } from "lucide-react";
import { makeTrials, type Direction } from "../session";

const sample: Direction[] = ["右", "右", "左", "右", "右"];

export default function Challenge() {
  const [trials, setTrials] = useState<Direction[][]>([]);
  const [answers, setAnswers] = useState<Direction[]>([]);
  const [index, setIndex] = useState(0);
  const ready = trials.length === 0;
  const finished = !ready && index === trials.length;
  const row = trials[index] ?? sample;
  const answered = answers.length > index;
  const correct = answers.filter((answer, i) => answer === trials[i][2]).length;
  const conflicts = trials.filter(t => t[0] !== t[2]);
  const resisted = answers.filter((answer, i) => answer === trials[i][2] && answer !== trials[i][0]).length;

  function begin() {
    setTrials(makeTrials());
    setIndex(0);
    setAnswers([]);
  }

  useEffect(() => {
    if (ready || finished) return;
    function onKey(event: KeyboardEvent) {
      if (event.repeat || event.altKey || event.metaKey || event.ctrlKey) return;
      if (!answered && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        setAnswers([...answers, event.key === "ArrowLeft" ? "左" : "右"]);
      } else if (answered && event.code === "Space" && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        setIndex(index + 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ready, finished, answered, answers, index]);

  const feedback = ready ? "示例 · 中间箭头向左" : !answered ? "中间的箭头指向哪边？" :
    (answers[index] === row[2] ? "答对了" : "再看一眼") + "，中间箭头向" + row[2];
  return <>
    <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
      <span>{ready ? "箭头抗干扰练习" : finished ? "练习完成" : "第 " + (index + 1) + " / " + trials.length + " 题"}</span>
      {ready ? "共 12 题" : <button onClick={begin} className="flex items-center gap-1 py-1 text-blue-700"><RotateCcw size={15}/>重新开始</button>}
    </div>
    <div className="flex min-h-64 flex-col items-center justify-center gap-6 rounded-2xl bg-violet-50 px-2 sm:min-h-80">
      {finished ? <div role="status" className="text-center">
        <div className="text-sm text-violet-800">本轮答对</div>
        <strong className="my-4 block text-5xl text-violet-900">{correct} / {trials.length}</strong>
        <p>方向有干扰时答对 {resisted} / {conflicts.length} 题</p>
        <p className="mt-2 text-sm text-slate-600">放松视线，休息片刻。</p>
      </div> : <>
        <div role="img" aria-label={row.join("、")} className="flex w-full max-w-96 justify-center">
          {row.map((direction, i) => {
            const Arrow = direction === "左" ? ArrowLeft : ArrowRight;
            return <Arrow key={i} strokeWidth={3} className={"h-auto w-[19%] " +
              (i === 2 && (ready || answered) ? "rounded-xl bg-white text-violet-700" : "")}/>;
          })}
        </div>
        <p aria-live="polite" className="font-medium">{feedback}</p>
      </>}
    </div>
    <div className="actions focus-actions">
      {ready || finished ? <button onClick={begin}><Play size={18}/>{ready ? "开始练习" : "再练一次"}</button> :
        answered ? <button onClick={() => setIndex(index + 1)}>{answers.length === trials.length ? "查看结果" : "下一题"}<ArrowRight size={18}/></button> :
        (["左", "右"] as const).map(direction =>
          <button key={direction} onClick={() => setAnswers([...answers, direction])}>
            {direction === "左" && <ArrowLeft size={20}/>}向{direction}{direction === "右" && <ArrowRight size={20}/>}
          </button>)}
    </div>
    {!ready && <div aria-label="答题记录" className="mt-5 flex gap-1">
      {trials.map((trial, i) => <span key={i} className={"flex-1 rounded-lg text-center text-xs leading-6 " +
        (!answers[i] ? "bg-slate-100 text-slate-500" : answers[i] === trial[2] ? "bg-teal-100 text-teal-900" : "bg-orange-100 text-orange-900")}>
        {!answers[i] ? i + 1 : answers[i] === trial[2] ? "✓" : "×"}
      </span>)}
    </div>}
  </>;
}
