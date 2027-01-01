// 図に使う小さな絵。飾りなので、読み上げない
const Svg = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 24 24"
    className="size-7 shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const HEAD = "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8";

export const Person = () => <Svg d={`${HEAD}M4 21a8 8 0 0 1 16 0`} />;
export const People = () => (
  <Svg d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M19 14.5a7 7 0 0 1 3 6.5" />
);
export const Hall = () => <Svg d="M3 21h18M5 21V10M10 21V10M14 21V10M19 21V10M3 10h18L12 3z" />;

/** 下向きの矢印 */
export const Down = () => (
  <svg viewBox="0 0 16 20" className="mx-auto my-1 h-5 w-4 text-brand" aria-hidden="true">
    <path d="M8 0v12" stroke="currentColor" strokeWidth="3" />
    <path d="M2 10l6 9 6-9z" fill="currentColor" />
  </svg>
);
