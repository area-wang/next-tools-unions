"use client";
import Calculator from "../calculator";
import { prepayment } from "../finance";

export default function Prepayment() {
  return <Calculator title="提前还贷计算器" methods={["缩短期限", "降低月供"]}
    fields={[["剩余本金", "元", 800000, 0.01], ["剩余期数", "个月", 240, 1, 600], ["年利率", "%", 3.1, 0, 100],
      ["提前偿还本金", "元", 200000, 0.01], ["违约金及手续费", "元", 0]]}
    validate={([balance,,,paid]) => paid > balance ? "提前偿还本金不能超过剩余本金" : undefined}
    note="适用于固定利率等额本息贷款，假定在当期还款后立即提前还本。缩期时维持原月供，尾款按实际余额结清。净节省已扣除违约金和手续费。"
    calculate={([balance, months, rate, paid, fee], method) => {
      const { term, payment, interest, saved, net } = prepayment(balance, months, rate, paid, fee, method === 0);
      return [["净节省", net], ["节省利息", saved], ["剩余利息", interest], ["新月供", payment], ["剩余期数", term + " 个月"], ["缩短期限", (months - term) + " 个月"]];
    }} />;
}
