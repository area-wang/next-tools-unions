"use client";
import Calculator from "../calculator";
import { mortgage } from "../finance";

export default function Mortgage() {
  return <Calculator title="房贷计算器" methods={["等额本息", "等额本金"]}
    fields={[["贷款金额", "万元", 100, 0.01, 1e6], ["贷款期限", "年", 30, 1, 50], ["年利率", "%", 3.1, 0, 100]]}
    note="按固定年利率、每月还款估算。等额本息每月还款相同，等额本金每月还款递减。"
    calculate={([amount, years, rate], method) => {
      const { first, last, interest, total } = mortgage(amount * 10000, years, rate, method === 1);
      return [[method ? "首月还款" : "每月还款", first], ["末月还款", last], ["总利息", interest], ["还款总额", total]];
    }} />;
}
