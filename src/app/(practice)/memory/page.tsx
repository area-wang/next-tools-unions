import { Eye, ListChecks, ChartNoAxesColumn } from "lucide-react";
import { Guide } from "../guide";
import Training from "./training";
import "./memory.css";

export const metadata = { title: "记忆力训练 · 数字、图形和位置" };

export default function Memory() {
  return <Guide path="/memory" intro="选一种记忆方式，每组挑战 5 题，看看自己能记住多少。"
    steps={[
      [<Eye key="eye" size={36}/>, "观察并记忆", "选好模式与难度，开始后记住画面。倒计时结束自动隐藏，也可以提前开始回忆。"],
      [<ListChecks key="answer" size={36}/>, "还原刚才的画面", "数字和图形按从左到右、从上到下的顺序输入，可以重复。位置只需选对格子，顺序不限。"],
      [<ChartNoAxesColumn key="score" size={36}/>, "核对答案", "每记对一项得 1 分。完成 5 题后自动记录正确率与全对题数，切换模式或难度可查看对应成绩。"],
    ]}
    note="只记录完成的练习，不保存具体答案。成绩仅供自我练习参考，不能用于判断记忆障碍。">
    <Training/>
  </Guide>;
}
