"use client";
import Calculator from "../calculator";
import { freedom } from "../finance";

export default function Freedom() {
  return <Calculator title="财务自由计算器"
    fields={[["每月支出", "元", 8000, 1], ["可投资资产", "元", 300000], ["每月投入", "元", 6000], ["年提取率", "%", 4, 0.01, 100], ["实际年收益率", "%", 5, 0, 100]]}
    note="目标资产等于年支出除以年提取率。假设每月末投入，收益率已扣除通胀，支出和投入按当前购买力保持不变。仅供估算，未来收益和提取安全性无法保证。"
    calculate={([expenses, assets, saving, withdrawal, growth]) => {
      const { target, gap, months } = freedom(expenses, assets, saving, withdrawal, growth);
      const time = !months ? "已达目标" : !Number.isFinite(months) ? "当前条件下无法达到" :
        `${Math.floor(months / 12)} 年 ${months % 12} 个月`;
      return [["目标资产", target], ["资产缺口", gap], ["完成进度", (100 * assets / target).toFixed(1) + "%"], ["预计还需", time]];
    }} />;
}
