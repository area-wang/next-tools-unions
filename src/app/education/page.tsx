"use client";
import Calculator from "../calculator";
import { education, stages } from "../finance";

export default function Education() {
  return <Calculator title="孩子教育成本预算"
    fields={[["孩子当前年龄", "岁", 3, 0, 21], ["费用年涨幅", "%", 3, 0, 100],
      ...stages.map((name, i): [string, string, number] =>
        [name + "年费用", "元", [18000, 12000, 15000, 20000, 30000][i]]),
      ["已备教育金", "元", 50000]]}
    note="按 3、6、12、15、18 岁入学，22 岁毕业。当前年龄算完整一年。年费用请按今天的价格填写，含学费、生活和课外支出。示例金额仅供试算，未计教育金收益。"
    calculate={([age, inflation, ...amounts]) => {
      const { total, costs, gap } = education(age, inflation, amounts.slice(0, 5), amounts[5]);
      return [["剩余教育总支出", total], ...costs.map((cost, i): [string, number] => [stages[i], cost]),
        ["资金缺口", gap], ["平均每月需准备", gap / ((22 - age) * 12)]];
    }} />;
}
