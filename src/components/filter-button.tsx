import type { ReactNode } from "react";

interface Props {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function FilterButton({ pressed, onClick, children }: Props) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className="min-h-11 rounded-full border border-brand bg-white px-4 text-sm font-bold text-brand aria-pressed:bg-brand aria-pressed:text-white"
    >
      {children}
    </button>
  );
}
