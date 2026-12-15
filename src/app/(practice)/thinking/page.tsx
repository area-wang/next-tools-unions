import { Lightbulb, ListChecks } from "lucide-react";
import { Guide } from "../guide";
import Quiz from "./quiz";

export const metadata = { title: "思维训练 · 数字找规律" };

export default function Thinking() {
  return <Guide path="/thinking" intro="数字找规律 · 从五个已知数字，推理第六个数字。"
    steps={[
      [<span key="diff" className="text-center text-sm font-bold">2　4　6<br/>+2　+2</span>, "先看相邻项", "试试比较相邻的两个数。例如 2、4、6，每次都加 2，下一项就是 8。"],
      [<Lightbulb key="idea" size={36}/>, "换个思路", "如果差值不固定，可以看倍数、交替加数、逐步增大的差值，或把前两项相加。"],
      [<ListChecks key="check" size={36}/>, "验证规律", "用猜到的规则检查所有已知项，再从四个选项中作答。看完解释后进入下一题。"],
    ]}
    note="有限数列可能有多种延续方式。这里按示例中的基础规律出题，成绩仅反映本轮答题表现。">
    <Quiz/>
  </Guide>;
}
