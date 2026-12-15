"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight, Check, Circle, Diamond, Heart, Hexagon, Moon, Play, RotateCcw,
  Square, Star, Triangle, Undo2, X,
} from "lucide-react";
import { levels, matches, modes, question, rounds, settings, symbols, type Mode, type Level } from "./logic";
import { Records, saveScore } from "./history";

type Phase = "setup" | "watch" | "recall" | "review";
const icons = [Circle, Triangle, Star, Square, Heart, Diamond, Moon, Hexagon];
const colors = ["#2364c5", "#047857", "#b45309", "#7541b9", "#cc3958", "#08799a", "#5452c5", "#93461a"];

function Item({mode, value}: {mode: Mode; value: number}) {
  if (mode === "数字") return <>{value}</>;
  const Icon = icons[value];
  return <span role="img" aria-label={symbols[value]} style={{color: colors[value]}}>
    <Icon size={26} fill="currentColor" fillOpacity=".16"/>
  </span>;
}

export default function Training() {
  const [mode, setMode] = useState<Mode>("数字");
  const [level, setLevel] = useState<Level>("初级");
  const [phase, setPhase] = useState<Phase>("setup");
  const [target, setTarget] = useState<number[]>([]);
  const [answer, setAnswer] = useState<number[]>([]);
  const [points, setPoints] = useState<number[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [saved, setSaved] = useState(false);
  const {length, pool, side, seconds: duration} = settings(mode, level);
  const positions = mode === "位置";
  const setup = phase === "setup";
  const review = phase === "review";
  const done = points.length === rounds;
  const hits = points.reduce((sum, n) => sum + n, 0);
  const perfect = points.filter(n => n === length).length;
  const correct = matches(mode, target, answer);
  const choices = Array.from({length:pool}, (_, i) => i);

  useEffect(() => {
    if (phase !== "watch") return;
    const deadline = performance.now() + duration * 1000;
    function tick() {
      const remaining = deadline - performance.now();
      if (remaining <= 0) setPhase("recall");
      else setSeconds(Math.ceil(remaining / 1000));
    }
    const id = window.setInterval(tick, 100);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [duration, phase]);

  function begin() {
    if (done || setup) setPoints([]);
    setTarget(question(mode, level));
    setAnswer([]);
    setSeconds(duration);
    setPhase("watch");
  }

  function pick(n: number) {
    if (positions && answer.includes(n)) setAnswer(answer.filter(item => item !== n));
    else if (answer.length < length) setAnswer([...answer, n]);
  }

  function submit() {
    if (phase !== "recall" || answer.length !== length) return;
    const count = correct.filter(Boolean).length;
    const next = [...points, count];
    setPoints(next);
    setPhase("review");
    if (next.length === rounds) {
      setSaved(saveScore({
        timestamp: Date.now(), mode, level, hits: hits + count, total: rounds * length,
        perfect: perfect + Number(count === length),
      }));
    }
  }

  function board() {
    const preview = setup ? [1, 3, 5, 8, 10, 14, 19].slice(0, length) : target;
    return <div className="memory-board" style={{gridTemplateColumns: "repeat(" + side + ", 1fr)"}}>
      {choices.map(n => {
        const selected = answer.includes(n);
        const marked = preview.includes(n);
        const label = "第" + (Math.floor(n/side)+1) + "行第" + (n%side+1) + "列";
        if (phase === "recall") return <button key={n} onClick={() => pick(n)}
          aria-label={label} aria-pressed={selected} disabled={!selected && answer.length === length}>
          {selected && <Check size={20}/>}
        </button>;
        const status = review && marked && !selected ? "missed" : review && selected && !marked ? "incorrect" : marked ? "marked" : "";
        return <span key={n} className={status} role="img" aria-label={label +
          (status === "missed" ? "漏选" : status === "incorrect" ? "错选" : marked ? "目标" : "空白")}>
          {status === "missed" ? "?" : status === "incorrect" ? <X size={19}/> : marked && <Check size={19}/>}
        </span>;
      })}
    </div>;
  }

  function sequence(values: number[], mark = false) {
    const columns = length > 5 ? 4 : length;
    return <div className="memory-row" style={{gridTemplateColumns: "repeat(" + columns + ", 1fr)"}}>
      {Array.from({length}, (_, i) => <span key={i} className={mark ? correct[i] ? "correct" : "incorrect" : ""}>
        {values[i] === undefined ? "·" : <Item mode={mode} value={values[i]}/>}
        {mark && <small>{correct[i] ? "✓" : "×"}</small>}
      </span>)}
    </div>;
  }

  return <div className="memory hum">
    {setup ? <>
      <div className="pace-options">
        <div role="group" aria-label="记忆模式">
          {modes.map(m => <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>{m}记忆</button>)}
        </div>
      </div>
      <div className="pace-options">
        <div role="group" aria-label="训练难度">
          {levels.map(l => <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>{l}</button>)}
        </div>
      </div>
    </> : <div className="mb-4 flex items-center justify-between text-sm">
      <b>{mode}记忆 · {level}</b>
      <span>第 {points.length + Number(!review)} / {rounds} 题</span>
      <button className="text-slate-600" onClick={() => {
        if (done || window.confirm("退出后本组未完成的成绩不会保存。确定退出吗？")) {
          setPhase("setup");
          setPoints([]);
          setAnswer([]);
        }
      }}>{done ? "更换设置" : "退出练习"}</button>
    </div>}

    <div className="memory-stage">
      <h2 role="status" className="font-semibold">
        {setup ? "示例 · " + duration + " 秒记住 " + length + (positions ? " 个位置" : mode === "数字" ? " 位数字" : " 个图形") :
          phase === "watch" ? "请记住画面 · " + seconds + " 秒" :
          phase === "recall" ? (positions ? "选出刚才亮起的位置" : "按顺序还原") + " · " + answer.length + " / " + length :
          "本题答对 " + points.at(-1) + " / " + length + " 项"}
      </h2>
      {positions ? board() : <>
        {review && <p>正确顺序</p>}
        {sequence(setup ? [2, 4, 1, 0, 3, 6, 7, 5] : phase === "recall" ? answer : target)}
        {review && <><p>你的答案</p>{sequence(answer, true)}</>}
      </>}
      <p>{positions ? review ? "✓ 选对　× 错选　? 漏选" : "顺序不限，再点一次可取消" :
        review ? "✓ 位置正确　× 位置错误" : "从左到右，先上排再下排，可重复"}</p>
    </div>

    {phase === "recall" && !positions && <div className="memory-pad" style={{gridTemplateColumns: mode === "数字" ? "repeat(5, 1fr)" : "repeat(4, 1fr)"}}>
      {choices.map(n => <button key={n} disabled={answer.length === length} onClick={() => pick(n)}>
        <Item mode={mode} value={n}/>
      </button>)}
    </div>}
    {done && <div role="status" className="mt-4 rounded-xl bg-teal-50 p-4 text-center text-teal-900">
      <strong className="text-xl">本组正确率 {Math.round(hits * 100 / (rounds * length))}%</strong>
      <p className="my-1 text-sm">答对 {hits} / {rounds * length} 项 · {perfect} 题全对</p>
      <p className="text-xs">{saved ? "成绩已保存到本机" : "成绩未保存，请检查浏览器存储设置"}</p>
    </div>}
    <div className="actions">
      {setup || review ? <button onClick={begin}>
        {done ? <RotateCcw size={17}/> : setup ? <Play size={17}/> : <ArrowRight size={17}/>}
        {done ? "再练一组" : setup ? "开始练习" : "下一题"}
      </button> : phase === "watch" ? <button onClick={() => setPhase("recall")}>记好了，提前作答</button> : <>
        <button onClick={submit} disabled={answer.length !== length}>提交答案</button>
        <button disabled={!answer.length} onClick={() => setAnswer(answer.slice(0,-1))}><Undo2 size={16}/>撤销</button>
      </>}
    </div>
    {(done || setup) && <Records key={mode + level} mode={mode} level={level}/>}
  </div>;
}
