"use client";

import type { ReactNode } from "react";
import { endpoints, type Json } from "@/data/api-demo";
import { useTabs } from "./useTabs";

const Key = ({ name }: { name: string }) => (
  <>
    <span className="text-white">&quot;{name}&quot;</span>
    <span className="text-white/60">: </span>
  </>
);

function Scalar({ value }: { value: string | number | boolean }) {
  return typeof value === "string" ? <span className="text-leaf">&quot;{value}&quot;</span> : <span className="text-sun">{String(value)}</span>;
}

/** Turns a value into indented lines, one element per line. */
function toLines(value: Json, depth = 0, prefix: ReactNode = null, end = ""): { depth: number; node: ReactNode }[] {
  const punct = (s: string) => <span className="text-white/60">{s}</span>;
  if (typeof value !== "object") return [{ depth, node: <>{prefix}<Scalar value={value} />{punct(end)}</> }];
  if (Array.isArray(value) && value.every((v) => typeof v !== "object")) {
    const items = value.map((v, i) => (
      <span key={i}>
        <Scalar value={v as string} />
        {i < value.length - 1 && punct(", ")}
      </span>
    ));
    return [{ depth, node: <>{prefix}{punct("[")}{items}{punct(`]${end}`)}</> }];
  }
  const isArray = Array.isArray(value);
  const entries = isArray ? value.map((v) => [null, v] as const) : Object.entries(value);
  return [
    { depth, node: <>{prefix}{punct(isArray ? "[" : "{")}</> },
    ...entries.flatMap(([k, v], i) => toLines(v, depth + 1, k === null ? null : <Key name={k} />, i < entries.length - 1 ? "," : "")),
    { depth, node: punct(`${isArray ? "]" : "}"}${end}`) },
  ];
}

export function RequestPanel() {
  const { active, tab, panel } = useTabs(endpoints.length);
  const current = endpoints[active];
  return (
    <div className="overflow-hidden rounded-3xl border-2 border-ink bg-ink text-white shadow-[0_30px_50px_-20px_rgb(0_0_0/0.6)]">
      <div role="tablist" aria-label="Choose a request" className="grid grid-cols-2 gap-2 p-3 sm:p-4">
        {endpoints.map((e, i) => (
          <button
            key={e.path}
            {...tab(i)}
            className={`cursor-pointer rounded-xl px-3.5 py-2.5 text-left transition-colors focus-visible:outline-leaf ${i === active ? "bg-leaf text-ink" : "bg-white/8 hover:bg-white/15"}`}
          >
            <span className="block text-sm font-bold sm:text-base">{e.label}</span>
            <span className={`block font-mono text-xs sm:text-sm ${i === active ? "text-ink/80" : "text-white/70"}`}>GET {e.path}</span>
          </button>
        ))}
      </div>
      <div {...panel} className="min-h-[33rem] border-t border-white/15 bg-panel p-5 font-mono text-[0.8125rem] leading-6 -outline-offset-4 focus-visible:outline-leaf sm:min-h-[30.5rem] sm:p-6 sm:text-sm sm:leading-7">
        <p className="mb-3 text-white/70">
          <span className="font-semibold text-leaf">200 OK</span> application/json
        </p>
        <code key={current.path} className="block">
          {toLines(current.response).map((line, i) => (
            <span key={i} className="line-in block break-words" style={{ paddingLeft: `${line.depth * 1.25 + 1}rem`, textIndent: "-1rem", animationDelay: `${i * 28}ms` }}>
              {line.node}
            </span>
          ))}
        </code>
      </div>
    </div>
  );
}
