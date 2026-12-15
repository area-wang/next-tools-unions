import { ScanSearch, Timer } from "lucide-react";
import { Guide } from "../guide";
import Grid from "./grid";

export const metadata = { title: "专注力训练 · 舒尔特方格" };

export default function Concentration() {
  return <Guide path="/concentration" intro="舒尔特方格 · 从 1 开始，按顺序找齐全部数字。"
    steps={[
      [<div key="sample" className="grid grid-cols-3 gap-0.5 text-xs font-semibold">
        {[4,8,2,6,1,9,7,3,5].map(n => <span key={n} className={"grid size-5 place-items-center rounded " + (n === 1 ? "bg-blue-600 text-white" : "bg-white")}>{n}</span>)}
      </div>, "选择方格", "初次练习建议选 3 × 3。点击开始后，方格会随机排列并开始计时。"],
      [<ScanSearch key="scan" size={36}/>, "依次寻找", "从 1 开始，按升序点击。点错时目标保持不变，找到正确的数字再继续。"],
      [<Timer key="time" size={36}/>, "查看结果", "最后一个数字点完即停止计时。先减少误点，再尝试更大的方格。"],
    ]}
    note="用时会受屏幕大小和操作方式影响。成绩仅供自己参考，感觉眼睛疲劳时请休息。">
    <Grid/>
  </Guide>;
}
