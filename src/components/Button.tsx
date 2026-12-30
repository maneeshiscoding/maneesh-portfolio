import type { ReactNode } from "react";

const LOOKS = {
  ink: "bg-ink text-white border-ink shadow-[0_4px_0_0_var(--color-leaf)]",
  white: "bg-white text-ink border-ink shadow-[0_4px_0_0_var(--color-ink)]",
  sun: "bg-sun text-ink border-ink shadow-[0_4px_0_0_var(--color-ink)]",
};

/** A pressable pill link. External addresses open in a new tab. */
export function Button({ href, look = "white", children, download }: { href: string; look?: keyof typeof LOOKS; children: ReactNode; download?: boolean }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      download={download || undefined}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-2 px-6 py-2.5 text-base font-bold transition-[translate,box-shadow] duration-150 hover:translate-y-0.5 hover:shadow-[0_2px_0_0_var(--color-ink)] active:translate-y-1 active:shadow-none [&_svg]:size-[1.125rem] [&_svg]:shrink-0 ${LOOKS[look]}`}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
