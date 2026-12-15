import { Hourglass, Zap, ChartColumn } from "lucide-react";
import { Guide } from "../guide";
import Signal from "./signal";

export const metadata = { title: "反应力训练 · 随机信号" };

export default function Reaction() {
  return <Guide path="/reaction" intro="随机信号 · 看到「现在点击」后，尽快按下训练区。"
    steps={[
      [<Hourglass key="wait" size={34}/>, "等待信号", "点击训练区开始。每次会随机等待 1.5 至 4 秒，先别点，也不要长按。"],
      [<span key="go" className="rounded-full bg-teal-600 p-3 text-white"><Zap size={24}/></span>, "看到提示就按", "训练区变绿并出现「现在点击」时，按下鼠标、触屏或空格键。提前按下会提示抢点，需重试本次。"],
      [<ChartColumn key="stats" size={36}/>, "比较五次成绩", "完成五次有效点击，查看最快值、平均值和中位数。中位数较少受偶尔走神影响。"],
    ]}
    note="屏幕刷新率、输入设备和浏览器会影响计时。建议在同一设备上比较，结果不能用于医学或驾驶能力评估。">
    <Signal/>
  </Guide>;
}
