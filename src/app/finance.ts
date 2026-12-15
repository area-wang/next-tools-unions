export function mortgage(principal: number, years: number, rate: number, equalPrincipal = false) {
  const months = years * 12;
  const r = rate / 1200;
  const base = principal / months;
  const payment = r ? principal * r / -Math.expm1(-months * Math.log1p(r)) : base;
  const interest = equalPrincipal ? principal * r * (months + 1) / 2
    : r ? Math.max(0, payment * months - principal) : 0;
  return {
    first: equalPrincipal ? base + principal * r : payment,
    last: equalPrincipal ? base * (1 + r) : payment,
    interest,
    total: principal + interest,
  };
}

export function renovation(area: number, price: number, furniture: number, appliances: number, other: number, percent: number) {
  const construction = area * price;
  const subtotal = construction + furniture + appliances + other;
  const reserve = subtotal * percent / 100;
  return { construction, subtotal, reserve, total: subtotal + reserve };
}

export function freedom(expenses: number, assets: number, saving: number, withdrawal: number, growth: number) {
  const target = expenses * 12 / (withdrawal / 100);
  const gap = Math.max(0, target - assets);
  const r = Math.expm1(Math.log1p(growth / 100) / 12);
  // End-of-month contributions. A nonpositive initial gain cannot close the gap.
  const gain = assets * r + saving;
  const duration = !gap ? 0 : gain <= 0 ? Infinity :
    r ? Math.log1p(gap * r / gain) / Math.log1p(r) : gap / saving;
  return { target, gap, months: gap ? Math.max(1, Math.ceil(duration - 1e-9)) : 0 };
}

export const stages = ["幼儿园", "小学", "初中", "高中", "大学"];

export function education(age: number, inflation: number, annual: number[], saved: number) {
  const costs = stages.map(() => 0);
  for (let year = Math.max(3, age); year < 22; year++) {
    const index = [6, 12, 15, 18, 22].findIndex(end => year < end);
    costs[index] += annual[index] * (1 + inflation / 100) ** (year - age);
  }
  const total = costs.reduce((sum, cost) => sum + cost, 0);
  return { total, costs, gap: Math.max(0, total - saved) };
}

export function compound(principal: number, rate: number, years: number, frequency: number) {
  const interest = principal * Math.expm1(years * frequency * Math.log1p(rate / 100 / frequency));
  return { interest, total: principal + interest };
}

export function fund(monthly: number, years: number, rate: number, beginning: boolean) {
  const months = years * 12;
  const factor = Math.exp(Math.log1p(rate / 100) / 12);
  let total = 0;
  for (let i = 0; i < months; i++) {
    total = beginning ? (total + monthly) * factor : total * factor + monthly;
  }
  const invested = monthly * months;
  return { total, invested, gain: total - invested };
}

export function stock(shares: number, cost: number, added: number, price: number, fee: number, current: number) {
  const count = shares + added;
  const invested = shares * cost + added * price + fee;
  return { count, invested, average: invested / count, profit: count * current - invested };
}

export function returns(initial: number, final: number, dividend: number, fee: number, days: number) {
  const profit = final + dividend - fee - initial;
  const ratio = profit / initial;
  const annual = ratio < -1 ? null : Math.expm1(Math.log1p(ratio) * 365 / days);
  return { profit, ratio, annual };
}

export function deposit(principal: number, rate: number, months: number) {
  const interest = principal * rate / 100 * months / 12;
  return { total: principal + interest, interest };
}

export function prepayment(balance: number, months: number, rate: number, paid: number, fee: number, shorten: boolean) {
  const remaining = balance - paid;
  const original = mortgage(balance, months / 12, rate);
  const reduced = mortgage(remaining, months / 12, rate);
  const payment = shorten ? original.first : reduced.first;
  let debt = remaining;
  let interest = 0;
  let term = 0;
  // Each period accrues interest before the payment, with a smaller final instalment.
  while (debt > 1e-7 && term < months) {
    const charge = debt * rate / 1200;
    interest += charge;
    debt += charge - payment;
    term++;
  }
  const saved = original.interest - interest;
  return { term, payment: Math.min(payment, remaining * (1 + rate / 1200)), interest, saved, net: saved - fee };
}
