import { ArrowRight, ScanEye, Pointer } from "lucide-react";
import { Guide } from "../guide";
import Challenge from "./challenge";

export const metadata = { title: "前额叶训练 · 箭头抗干扰练习" };

export default function Focus() {
  return <Guide path="/focus" intro="用 12 道箭头题练习选择性注意和抑制干扰，没有时间限制。"
    steps={[
      [<ScanEye key="eye" size={38}/>, "看正中间", "每题有五个箭头。先找到第三个，把注意力放在它的箭头尖上。"],
      [<svg key="sample" viewBox="0 0 100 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {[0, 20, 60, 80].map(x => <path key={x} transform={`translate(${x} 0)`} d="M3 14h14m-6-6 6 6-6 6"/>)}
        <path stroke="#be123c" d="M57 14H43m6-6-6 6 6 6"/>
      </svg>, "忽略两侧", "例如图中，四个外侧箭头朝右，但中间朝左，这一题应选「向左」。"],
      [<span key="tap" className="flex"><Pointer/><ArrowRight/></span>, "选择方向", "点击向左或向右，也可以按键盘方向键。看完反馈，点击下一题或按空格继续。"],
    ]}
    note="结果只反映这组题目的表现，不能用于评估前额叶健康或诊断注意力障碍。感觉疲劳时可以随时休息。">
    <Challenge/>
  </Guide>;
}
