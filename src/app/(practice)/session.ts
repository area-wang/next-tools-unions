export function cycleAt(elapsedMs: number, inhale: number, exhale: number, rounds: number) {
  const length = inhale + exhale;
  const total = rounds * length;
  const elapsed = Math.min(total, elapsedMs / 1000);
  const position = elapsed % length;
  const done = elapsed >= total;
  const breathingIn = position < inhale;
  const expansion = breathingIn ? position / inhale : (length - position) / exhale;
  return {
    done, breathingIn, expansion,
    round: Math.min(rounds, Math.floor(elapsed / length) + 1),
    seconds: done ? 0 : Math.ceil((breathingIn ? inhale : length) - position),
    remaining: Math.ceil(total - elapsed),
    progress: elapsed / total,
  };
}

export type Direction = "左" | "右";

// Equal numbers of congruent and conflicting trials in both directions.
export function makeTrials() {
  const trials: Direction[][] = [];
  for (const middle of ["左", "右"] as const) {
    for (const side of ["左", "右"] as const) {
      for (let i = 0; i < 3; i++) trials.push([side, side, middle, side, side]);
    }
  }
  return shuffle(trials);
}

function shuffle<T>(items: T[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

export function makeGrid(size: number) {
  return shuffle(Array.from({ length: size * size }, (_, i) => i + 1));
}

function randomInt(min: number, max: number) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

export function makePuzzles() {
  return shuffle(["add", "multiply", "alternate", "increase", "sum", "subtract"]).map(kind => {
    const start = randomInt(2, 8);
    const step = randomInt(2, 6);
    const factor = randomInt(2, 3);
    const other = step + randomInt(1, 4);
    const explanations: Record<string, string> = {
      add: `每次加 ${step}`,
      subtract: `每次减 ${step}`,
      multiply: `每次乘 ${factor}`,
      alternate: `交替加 ${step}、加 ${other}`,
      increase: `从加 ${step} 开始，每次多加 1`,
      sum: "从第三项起，每一项等于前两项之和",
    };
    const numbers = [kind === "subtract" ? start + 5 * step : start];
    for (let i = 1; i <= 5; i++) {
      const last = numbers[i - 1];
      switch (kind) {
        case "multiply": numbers.push(last * factor); break;
        case "alternate": numbers.push(last + (i % 2 ? step : other)); break;
        case "increase": numbers.push(last + step + i - 1); break;
        case "sum": numbers.push(last + (i === 1 ? step : numbers[i - 2])); break;
        case "subtract": numbers.push(last - step); break;
        default: numbers.push(last + step);
      }
    }
    const answer = numbers[5];
    const distractors = shuffle([-step, -1, 1, step, other].filter(n => answer + n > 0));
    const choices = shuffle([answer, ...distractors.slice(0, 3).map(n => answer + n)]);
    return { kind, sequence: numbers.slice(0, 5), answer, choices, explanation: explanations[kind] };
  });
}

export function reactionStats(times: number[]) {
  if (!times.length) return null;
  const sorted = [...times].sort((a, b) => a - b);
  const mid = Math.floor(times.length / 2);
  return {
    best: sorted[0],
    median: times.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2,
    average: Math.round(times.reduce((total, value) => total + value, 0) / times.length),
  };
}
