"use client";
import Calculator from "../calculator";
import { deposit } from "../finance";

export default function Deposit() {
  return <Calculator title="存款利息计算器"
    fields={[["存款本金", "元", 100000, 0.01], ["年利率", "%", 1.5, 0, 100], ["存期", "个月", 36, 1, 600]]}
    note="按整存整取、到期一次还本付息计算。利息为本金乘以年利率和存期年数，不考虑提前支取或自动转存。"
    calculate={([principal, rate, months]) => {
      const { total, interest } = deposit(principal, rate, months);
      return [["到期利息", interest], ["存款本金", principal], ["到期本息", total]];
    }} />;
}
