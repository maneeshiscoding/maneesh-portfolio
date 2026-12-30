import { tapes } from "@/data/profile";

/** One loop of words, twice, so it can run without a gap. The copy is hidden from screen readers. */
function Strip({ items, mark, seconds, reverse }: { items: string[]; mark: string; seconds: number; reverse?: boolean }) {
  return (
    <div className="tape flex w-max" style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? "reverse" : undefined }}>
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
          {items.map((x) => (
            <li key={x} className="flex items-center gap-8 pr-8 text-xl font-black tracking-tight whitespace-nowrap uppercase sm:text-3xl">
              {x} <span aria-hidden="true">{mark}</span>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

/** Two crossed strips of moving tape. They stop under the pointer. */
export function Tapes() {
  return (
    <div className="relative overflow-hidden py-14 sm:py-20">
      <div className="absolute inset-x-[-4%] top-1/2 -translate-y-1/2 rotate-2 overflow-hidden bg-[#6d28d9] py-3 text-white sm:py-4">
        <Strip items={tapes.stack} mark="/" seconds={45} reverse />
      </div>
      <div className="relative -mx-[4%] -rotate-2 overflow-hidden border-y-2 border-ink bg-sun py-3 sm:py-4">
        <Strip items={tapes.work} mark="✺" seconds={38} />
      </div>
    </div>
  );
}
