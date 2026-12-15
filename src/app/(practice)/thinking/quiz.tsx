"use client";

import { useState } from "react";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import { makePuzzles } from "../session";

export default function Quiz() {
  const [questions, setQuestions] = useState<ReturnType<typeof makePuzzles>>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const question = questions[index];
  const selected = answers[index];
  const ready = !questions.length;
  const correct = answers.filter((answer, i) => questions[i].answer === answer).length;

  function start() {
    setQuestions(makePuzzles());
    setAnswers([]);
    setIndex(0);
  }

  return <div>
    <div className="mb-4 flex items-center justify-between text-sm text-slate-600">
      <span>{ready ? "每轮 6 题" : question ? `第 ${index + 1} / ${questions.length} 题` : "本轮完成"}</span>
      {question && <button onClick={start} className="flex items-center gap-1 text-blue-700"><RotateCcw size={15}/>重新开始</button>}
    </div>
    {ready || question ? <div className="drill-stage bg-violet-50 text-violet-950">
      <p className="text-sm">{ready ? "示例 · 每次加 2" : "下一个数字是什么？"}</p>
      <div className="grid w-full grid-cols-3 gap-2 text-2xl font-bold tabular-nums sm:grid-cols-6">
        {[...(question?.sequence ?? [2,4,6,8,10]), ready ? 12 : selected === undefined ? "?" : question.answer].map((n, i) =>
          <span key={i} className={"rounded-xl py-4 text-center " + (i === 5 ? "bg-violet-700 text-white" : "bg-white")}>{n}</span>)}
      </div>
      <p className="min-h-6 text-sm" role="status">{ready ? "先找规律，再选答案" : selected === undefined ?
        "从下面四个数字中选择一个" : (selected === question.answer ? "答对了！" : "正确答案是 " + question.answer + "。") + question.explanation + "。"}</p>
    </div> : <div className="rounded-xl bg-violet-50 p-5">
      <h2 role="status" className="mb-4 text-xl font-bold">答对 {correct} / {questions.length} 题</h2>
      {questions.map(({sequence, answer, explanation}, i) =>
        <div key={i} className="border-t border-violet-200 py-2 text-sm">
          <p className="font-semibold">{sequence.join("、")} → {answer}</p>
          <p className="text-slate-600">{explanation} · {answers[i] === answer ? "答对" : "你选了 " + answers[i]}</p>
        </div>)}
    </div>}
    {question && <div className="mt-4 grid grid-cols-2 gap-3">
      {question.choices.map(n => <button key={n} disabled={selected !== undefined} onClick={() => setAnswers([...answers, n])}
        className={"rounded-xl border py-3 text-lg font-semibold " + (selected === undefined ? "border-slate-200 hover:bg-violet-50" :
          n === question.answer ? "border-teal-400 bg-teal-50 text-teal-800" : n === selected ? "border-orange-400 bg-orange-50 text-orange-800" : "border-slate-100 text-slate-500")}>
        {n}{selected !== undefined && (n === question.answer ? " ✓" : n === selected ? " ×" : "")}
      </button>)}
    </div>}
    <div className="actions focus-actions">
      {!question ? <button onClick={start}><Play size={17}/>{ready ? "开始练习" : "再练一次"}</button> :
        selected !== undefined && <button onClick={() => setIndex(index + 1)}>
          {index === questions.length - 1 ? "查看结果" : "下一题"}<ArrowRight size={17}/>
        </button>}
    </div>
  </div>;
}
