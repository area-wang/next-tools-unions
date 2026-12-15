import test from "node:test";
import assert from "node:assert/strict";
import { cycleAt, makeTrials } from "../src/app/(practice)/session.ts";

test("吸气逐渐展开，在呼气开始时达到最大，换轮时缩回", () => {
  const at = ms => cycleAt(ms, 3, 4, 5);
  assert.equal(at(0).remaining, 35);
  assert.equal(at(1500).expansion, 0.5);
  assert.equal(at(2999).seconds, 1);
  assert.equal(at(3000).breathingIn, false);
  assert.equal(at(3000).seconds, 4);
  assert.equal(at(3000).expansion, 1);
  assert.equal(at(5000).expansion, 0.5);
  assert.equal(at(7000).round, 2);
  assert.equal(at(7000).expansion, 0);
});

test("完成时不多算一轮，延迟更新也不出现负数", () => {
  for (const ms of [150000, 151234]) {
    const state = cycleAt(ms, 4, 6, 15);
    assert.equal(state.done, true);
    assert.equal(state.round, 15);
    assert.equal(state.progress, 1);
    assert.equal(state.remaining, 0);
    assert.equal(state.seconds, 0);
  }
});

test("每轮左右方向、同向和干扰题各占一半", () => {
  const trials = makeTrials();
  assert.equal(trials.length, 12);
  for (const center of ["左","右"]) {
    for (const side of ["左","右"]) {
      const pattern = [side, side, center, side, side].join("");
      assert.equal(trials.filter(row => row.join("") === pattern).length, 3);
    }
  }
});

import { makeGrid, makePuzzles, reactionStats } from "../src/app/(practice)/session.ts";

test("每档舒尔特方格包含从 1 开始的连续数字，且没有重复", () => {
  for (const size of [3, 4, 5]) {
    const grid = makeGrid(size);
    assert.equal(grid.length, size ** 2);
    assert.ok(grid.sort((a,b) => a-b).every((n,i) => n === i + 1));
  }
});

test("六种数字题的答案符合对应规律，四个选项唯一且包含答案", () => {
  for (let round = 0; round < 50; round++) {
    const puzzles = makePuzzles();
    assert.equal(new Set(puzzles.map(p => p.kind)).size, 6);
    for (const {kind, sequence, answer, choices} of puzzles) {
      const [a,b,c,d,e] = sequence;
      const expected = {
        add: e + b - a,
        subtract: e - (a - b),
        multiply: e * (b / a),
        alternate: e + d - c,
        increase: e + (e - d) + 1,
        sum: d + e,
      };
      assert.equal(answer, expected[kind]);
      assert.equal(new Set(choices).size, 4);
      assert.ok(choices.includes(answer));
    }
  }
});

test("反应时间统计不改变答题顺序，空记录不产生虚假成绩", () => {
  const times = [230, 180, 250, 800, 210];
  assert.equal(reactionStats([]), null);
  assert.deepEqual(reactionStats(times), {best:180, median:230, average:334});
  assert.deepEqual(times, [230, 180, 250, 800, 210]);
});

import { techniques } from "../src/app/(practice)/techniques.ts";

test("每个呼吸和放松模式都有图解和匹配的吸呼计时", () => {
  for (const options of Object.values(techniques)) {
    assert.equal(new Set(options.map(item => item.name)).size, 4);
    for (const option of options) {
      assert.equal(option.steps.length, 3);
      assert.equal(option.tempos.length, 2);
      for (const [inhale, exhale] of option.tempos) {
        assert.ok(inhale > 0 && exhale >= inhale);
        const phase = cycleAt(inhale * 1000, inhale, exhale, 5);
        assert.equal(phase.breathingIn, false);
        assert.equal(phase.seconds, exhale);
        assert.equal(cycleAt((inhale + exhale) * 5000, inhale, exhale, 5).done, true);
      }
    }
  }
});
