"use client";
import Calculator from "../calculator";
import { compound } from "../finance";

export default function Compound() {
  return <Calculator title="复利计算器" methods={["按年复利", "按月复利"]}
    fields={[["初始本金", "元", 100000, 0.01], ["名义年利率", "%", 5, -99, 100], ["投资年限", "年", 10, 1, 80]]}
    note="每期利息并入本金。按月复利时，月利率为名义年利率除以 12。假设期间无追加或提取。"
    calculate={([principal, rate, years], method) => {
      const { interest, total } = compound(principal, rate, years, method ? 12 : 1);
      return [["期末本息", total], ["本金", principal], ["累计收益", interest]];
    }} />;
}
