"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { cycleAt } from "./session";

import { Diagram, Guide } from "./guide";
import { techniques } from "./techniques";

const notes = {
  "/breathing": "计时仅供参考，不要屏息或勉强跟拍。请在安全、静止的环境中练习。如有心肺疾病或正在接受呼吸治疗，请先咨询医生。",
  "/vagus": "这些是日常放松练习，改善迷走神经功能的证据有限，不能替代诊疗。请勿按压颈部、屏息或用力发声。",
};

function clock(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
}

export function PacedPractice({ path }: { path: keyof typeof techniques }) {
  const [selected, setSelected] = useState(0);
  const options = techniques[path];
  const practice = options[selected];
  const { tempos, action: out, hints } = practice;
  const [rounds, setRounds] = useState(5);
  const [tempo, setTempo] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [start, setStart] = useState<number | null>(null);
  const [inhale, exhale] = tempos[tempo];
  const cycle = cycleAt(elapsed, inhale, exhale, rounds);
  const running = start !== null && !cycle.done;
  const paused = !running && elapsed > 0 && !cycle.done;
  const phase = cycle.done ? "已完成" : paused ? "已暂停" :
    !running ? "准备好" : cycle.breathingIn ? "吸气" : out;
  const hint = cycle.done || paused ? "回到自然呼吸，放松肩膀" :
    !running ? "坐稳放松，按自己的节奏练习" :
    cycle.breathingIn ? hints[0] : hints[1];

  useEffect(() => {
    if (!running || start === null) return;
    const tick = () => setElapsed(performance.now() - start);
    const timer = window.setInterval(tick, 50);
    function autoPause() {
      if (document.hidden) {
        tick();
        setStart(null);
      }
    }
    document.addEventListener("visibilitychange", autoPause);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", autoPause);
    };
  }, [running, start]);

  function reset() {
    setStart(null);
    setElapsed(0);
  }
  function toggle() {
    if (running) {
      setStart(null);
    } else {
      const resumeAt = cycle.done ? 0 : elapsed;
      setElapsed(resumeAt);
      setStart(performance.now() - resumeAt);
    }
  }

  return <Guide path={path} intro={practice.intro} note={notes[path]}
    steps={practice.steps.map(([diagram, title, detail]) =>
      [<Diagram action={diagram} key={title}/>, title, detail])}>
    <div className={path === "/vagus" ? "hum" : "air"}>
      <div className="technique-picker" role="group" aria-label="练习类型">
        {options.map(({name}, index) =>
          <button key={name} disabled={running} aria-pressed={index === selected} onClick={() => {
            if (index !== selected) {
              reset();
              setTempo(0);
              setSelected(index);
            }
          }}>{name}</button>)}
      </div>
      <div className="pace-options">
        <div role="group" aria-label="呼吸节奏">
          {tempos.map(([a, b], index) =>
            <button key={a + "-" + b} disabled={running} aria-pressed={tempo === index} onClick={() => {
              if (tempo !== index) { reset(); setTempo(index); }
            }}>吸 {a} 秒 · 呼 {b} 秒</button>)}
        </div>
        <select aria-label="练习轮数" value={rounds} disabled={running}
          onChange={event => { reset(); setRounds(Number(event.target.value)); }}>
          {[5, 10, 15].map(count => <option key={count} value={count}>{count} 轮</option>)}
        </select>
      </div>
      <div className="pace-scene">
        <div className="flex justify-between px-5 pt-4 text-sm font-medium tabular-nums">
          <span>第 {cycle.round} / {rounds} 轮</span>
          <span>剩余 {clock(cycle.remaining)}</span>
        </div>
        <div className="orb">
          <svg aria-hidden="true" viewBox="0 0 260 260" fill="none">
            <circle cx="130" cy="130" r="124" stroke="currentColor" strokeOpacity=".22" strokeDasharray="2 6" strokeWidth="3"/>
            <circle cx="130" cy="130" r="124" stroke="currentColor" strokeWidth="4" strokeLinecap="round"
              transform="rotate(-90 130 130)" pathLength="1" strokeDasharray="1" strokeDashoffset={1-cycle.progress}/>
            <g className="petals" style={{ transform: "scale(" + (0.68 + cycle.expansion * 0.32) + ")" }}>
              {Array.from({length: 8}, (_, i) => <ellipse key={i} cx="130" cy="95" rx="53" ry="82"
                transform={"rotate(" + i * 45 + " 130 130)"} fill="currentColor" fillOpacity=".105" stroke="white" strokeOpacity=".7"/>)}
            </g>
            <circle cx="130" cy="130" r="64" fill="white" fillOpacity=".96"/>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <strong role="status" className={phase.length > 3 ? "text-lg" : "text-2xl"}>{phase}</strong>
            <span className="mt-1 text-sm tabular-nums">{running ? cycle.seconds + " 秒" : cycle.done ? rounds + " 轮" : paused ? "自然呼吸" : clock((inhale + exhale) * rounds)}</span>
          </div>
        </div>
        <p className="px-2 pb-5 text-center text-sm">{hint}</p>
      </div>
      <div className="actions">
        <button onClick={toggle}>{running ? <Pause size={18}/> : <Play size={18}/>}
          {running ? "暂停" : paused ? "继续" : cycle.done ? "再练一次" : "开始练习"}
        </button>
        <button onClick={reset}><RotateCcw size={17}/>重置</button>
      </div>
      <p className="mt-3 text-center text-xs leading-5 text-slate-600">切到后台会自动暂停。头晕、胸闷或气短时请立即停止。</p>
    </div>
  </Guide>;
}
