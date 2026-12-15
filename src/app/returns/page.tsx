"use client";
import Calculator from "../calculator";
import { returns } from "../finance";

function percent(value: number) {
  return Number.isFinite(value * 100) ? (value * 100).toFixed(2) + "%" : "超出计算范围";
}

export default function Returns() {
  return <Calculator title="投资收益率计算器"
    fields={[["初始投入", "元", 100000, 0.01], ["期末市值或卖出金额", "元", 110000], ["现金分红", "元", 2000], ["税费合计", "元", 100], ["持有天数", "天", 365, 1, 36500]]}
    note="适用于一次性投入。期末金额不含现金分红，税费只扣一次。按 365 天复合年化，将分红视为期末收取。短期年化结果可能偏大。"
    calculate={([initial, final, dividend, fee, days]) => {
      const { profit, ratio, annual } = returns(initial, final, dividend, fee, days);
      return [["持有期收益率", percent(ratio)], ["净收益", profit], ["年化收益率", annual === null ? "不适用" : percent(annual)]];
    }} />;
}
