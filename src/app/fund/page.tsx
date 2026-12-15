"use client";
import Calculator from "../calculator";
import { fund } from "../finance";

export default function Fund() {
  return <Calculator title="基金定投计算器" methods={["月末投入", "月初投入"]}
    fields={[["每月投入", "元", 2000, 0.01], ["定投年限", "年", 10, 1, 80], ["预期年收益率", "%", 6, -99, 100]]}
    note="按年收益率折算固定月复合收益率，分红再投资，不计手续费。实际基金净值会波动，示例收益不代表未来表现。"
    calculate={([monthly, years, rate], method) => {
      const { total, invested, gain } = fund(monthly, years, rate, method === 1);
      return [["期末资产", total], ["累计投入", invested], ["累计收益", gain], ["定投次数", years * 12 + " 次"]];
    }} />;
}
