export const modes = ["数字", "图形", "位置"] as const;
export const levels = ["初级", "中级", "高级"] as const;
export type Mode = typeof modes[number];
export type Level = typeof levels[number];
export const rounds = 5;
export const symbols = ["圆形", "三角", "星形", "方块", "爱心", "菱形", "月亮", "六边形"];
export const historyLimit = 100;

export function settings(mode: Mode, level: Level) {
  const index = levels.indexOf(level);
  const side = index + 3;
  const length = mode === "数字" ? 4 + 2 * index : 3 + 2 * index;
  const pool = mode === "位置" ? side * side : mode === "图形" ? symbols.length : 10;
  return { length, pool, side, seconds: 6 - index };
}

export function question(mode: Mode, level: Level) {
  const { length, pool } = settings(mode, level);
  const available = Array.from({length: pool}, (_, i) => i);
  return Array.from({length}, () => {
    const index = Math.floor(Math.random() * available.length);
    return mode === "位置" ? available.splice(index, 1)[0] : available[index];
  });
}

export function matches(mode: Mode, target: number[], answer: number[]) {
  return target.map((item, i) => mode === "位置" ? answer.includes(item) : answer[i] === item);
}

export type Score = {
  mode: Mode;
  level: Level;
  timestamp: number;
  hits: number;
  total: number;
  perfect: number;
};

export function parseScores(raw: string | null): Score[] {
  if (!raw) return [];
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(s =>
      s && modes.includes(s.mode) && levels.includes(s.level) &&
      Number.isFinite(new Date(s.timestamp).getTime()) && typeof s.timestamp === "number" &&
      Number.isInteger(s.total) && s.total > 0 &&
      Number.isInteger(s.hits) && s.hits >= 0 && s.hits <= s.total &&
      Number.isInteger(s.perfect) && s.perfect >= 0 && s.perfect <= rounds
    ).slice(0, historyLimit);
  } catch { return []; }
}

export function percentage(score: Score) {
  return Math.round(score.hits * 100 / score.total);
}
