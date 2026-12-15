import test from "node:test";
import assert from "node:assert/strict";
import { settings, modes, levels, question, matches, parseScores, percentage, historyLimit } from "../src/app/(practice)/memory/logic.ts";

test("九种组合的题目长度、范围、难度和位置去重", () => {
  for (const mode of modes) {
    let previous = 0;
    for (const level of levels) {
      const {length, pool, seconds} = settings(mode, level);
      assert.ok(length > previous && seconds > 0);
      previous = length;
      for (let i = 0; i < 50; i++) {
        const target = question(mode, level);
        assert.equal(target.length, length);
        assert.ok(target.every(n => Number.isInteger(n) && n >= 0 && n < pool));
        if (mode === "位置") assert.equal(new Set(target).size, length);
      }
    }
  }
});

test("数字和图形逐位判分，位置题忽略顺序", () => {
  assert.deepEqual(matches("数字", [0,5,0,1], [0,0,5,1]), [true,false,false,true]);
  assert.deepEqual(matches("图形", [3,3,1], [1,3,3]), [false,true,false]);
  assert.deepEqual(matches("位置", [0,1,2], [2,0,4]), [true,false,true]);
});

test("记录解析拒绝损坏的数据，只保留最近一百组", () => {
  const score = { mode:"图形", level:"初级", hits:10, total:15, perfect:2, timestamp: Date.now() };
  assert.equal(percentage(score), 67);
  assert.deepEqual(parseScores("invalid"), []);
  assert.deepEqual(parseScores(JSON.stringify([null, { ...score, hits: 42 }, score])), [score]);
  assert.equal(parseScores(JSON.stringify(Array(105).fill(score))).length, historyLimit);
});
