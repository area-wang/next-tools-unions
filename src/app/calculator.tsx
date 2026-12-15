"use client";

import { useState } from "react";

type Field = [label: string, unit: string, initial: number, min?: number, max?: number];
type Result = [label: string, value: number | string];

export default function Calculator({ title, note, fields, methods, validate, calculate }: {
  title: string;
  note: string;
  fields: Field[];
  methods?: string[];
  validate?: (values: number[], method: number) => string | undefined;
  calculate: (values: number[], method: number) => Result[];
}) {
  const defaults = fields.map(field => String(field[2]));
  const [inputs, setInputs] = useState(defaults);
  const [method, setMethod] = useState(0);
  const errors = fields.map(([, unit, , min = 0, max = 1e10], i) => {
    const value = Number(inputs[i]);
    if (!inputs[i]) return "请输入数值";
    if (value < min || value > max) return `请输入 ${min} 至 ${max} 之间的数值`;
    if (["年", "个月", "股", "岁", "天"].includes(unit) && !Number.isInteger(value)) return "请输入整数";
  });
  const values = inputs.map(Number);
  const error = errors.some(Boolean) ? "请检查输入后查看结果" : validate?.(values, method);
  const results = error ? [] : calculate(values, method);
  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        <button className="cursor-pointer text-sm text-blue-700 hover:underline"
          onClick={() => { setInputs(defaults); setMethod(0); }}>重置示例</button>
      </div>
      <div className="grid items-start gap-5 md:grid-cols-[1.2fr_1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          {methods && <div className="mb-5 flex rounded-xl bg-slate-100 p-1">
            {methods.map((name, i) => <button key={name} aria-pressed={method === i}
              className="flex-1 cursor-pointer rounded-lg py-2 text-sm aria-pressed:bg-blue-700 aria-pressed:text-white"
              onClick={() => setMethod(i)}>{name}</button>)}
          </div>}
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map(([label, unit, , min = 0, max = 1e10], i) => (
              <label key={label} className="min-w-0 text-sm text-slate-600">
                {label}
                <span className="mt-2 flex items-center rounded-xl border border-slate-200 px-3 focus-within:border-blue-600">
                  <input type="number" min={min} max={max} step={unit === "年" ? 1 : "any"}
                    aria-label={label} aria-invalid={!!errors[i]} value={inputs[i]}
                    className="min-w-0 flex-1 py-3 text-base font-medium text-slate-950 outline-none"
                    onChange={e => setInputs(inputs.map((v, j) => i === j ? e.target.value : v))} />
                  {unit}
                </span>
                {errors[i] && <span className="text-red-700">{errors[i]}</span>}
              </label>
            ))}
          </div>
        </section>
        <section aria-live="polite" className="min-w-0 rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
          {error && <p role="alert">{error}</p>}
          <dl className="tabular-nums">
            {results.map(([label, value], i) => (
              <div key={label} className={i ? "flex flex-wrap justify-between gap-2 py-2 text-sm" : "mb-3 border-b border-blue-700 pb-5"}>
                <dt className="text-blue-100">{label}</dt>
                <dd className={i ? "font-semibold" : "mt-2 text-3xl font-bold wrap-anywhere"}>
                  {typeof value === "number" ? value.toLocaleString("zh-CN", {minimumFractionDigits: 2, maximumFractionDigits: 2}) + " 元" : value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm leading-6 text-blue-100">{note}</p>
        </section>
      </div>
    </>
  );
}
