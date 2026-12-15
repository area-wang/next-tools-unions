"use client";
import Calculator from "../calculator";
import { renovation } from "../finance";

export default function Renovation() {
  return <Calculator title="装修预算计算器"
    fields={[["装修面积", "㎡", 90, 0.01, 100000], ["硬装单价", "元/㎡", 1200, 0, 1e6], ["家具软装", "元", 30000], ["家电", "元", 20000], ["设计及其他", "元", 5000], ["预备金比例", "%", 10, 0, 100]]}
    note="硬装单价包含人工和材料。预备金按全部费用小计提取，用于增项和价格浮动。"
    calculate={([area, price, furniture, appliances, other, percent]) => {
      const { construction, subtotal, reserve, total } = renovation(area, price, furniture, appliances, other, percent);
      return [["预计总预算", total], ["硬装费用", construction], ["费用小计", subtotal], ["预备金", reserve], ["每平方米均价", total / area]];
    }} />;
}
