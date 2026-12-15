"use client";
import Calculator from "../calculator";
import { stock } from "../finance";

export default function Stock() {
  return <Calculator title="股票持仓成本计算器"
    fields={[["原持仓数量", "股", 1000], ["原每股成本", "元", 15], ["本次买入数量", "股", 500, 1],
      ["买入单价", "元", 12, 0.001], ["买入费用合计", "元", 5], ["当前股价", "元", 13]]}
    note="原持仓成本已含历史费用。按股数加权平均，浮动盈亏不扣未来卖出费用。首次买入可将原持仓数量填为 0。"
    calculate={([shares, cost, added, price, fee, current]) => {
      const { count, invested, average, profit } = stock(shares, cost, added, price, fee, current);
      return [["每股持仓成本", average.toFixed(4) + " 元"], ["总持仓", count + " 股"], ["总成本", invested], ["当前市值", count * current], ["浮动盈亏", profit]];
    }} />;
}
