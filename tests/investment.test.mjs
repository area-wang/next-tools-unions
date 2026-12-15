import test from "node:test";
import assert from "node:assert/strict";
import { education, compound, fund, stock, returns, deposit, prepayment } from "../src/app/finance.ts";

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-6, String(actual));

test("教育费用从当前年龄起算，出生至入园期间也计算涨幅", () => {
  const annual = [100, 200, 300, 400, 500];
  const budget = education(15, 0, annual, 500);
  assert.deepEqual(budget.costs, [0, 0, 0, 1200, 2000]);
  assert.equal(budget.gap, 2700);
  close(education(0, 10, annual, 0).costs[0], 100 * (1.1**3 + 1.1**4 + 1.1**5));
  assert.equal(education(21, 3, annual, 600).gap, 0);
});
test("复利按年或按月", () => {
  close(compound(100, 10, 2, 1).total, 121);
  close(compound(100, 12, 1, 12).total, 100 * 1.01**12);
});
test("定投支持零收益、负收益和月初月末", () => {
  assert.equal(fund(100, 1, 0, true).total, 1200);
  close(fund(100, 1, 10, true).total, fund(100, 1, 10, false).total * 1.1**(1/12));
  assert.ok(fund(100, 1, -5, false).gain < 0);
});
test("加仓计入手续费", () => {
  assert.deepEqual(stock(100, 10, 100, 8, 10, 9), { count: 200, invested: 1810, average: 9.05, profit: -10 });
});
test("分红税费和两年复合年化", () => {
  close(returns(100, 120, 2, 1, 730).annual, 0.1);
  assert.equal(returns(100, 0, 0, 0, 365).annual, -1);
});
test("半年定存按单利计息", () => {
  assert.deepEqual(deposit(10000, 2, 6), { interest: 100, total: 10100 });
});
test("提前还贷支持结清、零利率和两种部分还款方式", () => {
  const full = prepayment(10000, 1, 12, 10000, 20, true);
  close(full.net, 80);
  assert.equal(full.term, 0);
  assert.equal(prepayment(12000, 12, 0, 6000, 0, true).term, 6);
  const shorter = prepayment(12000, 12, 12, 6000, 0, true);
  const lower = prepayment(12000, 12, 12, 6000, 0, false);
  assert.equal(lower.term, 12);
  assert.equal(shorter.term, 6);
  assert.ok(shorter.saved > lower.saved);
  close(shorter.payment, 2 * lower.payment);
});
