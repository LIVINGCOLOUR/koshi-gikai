// 合志市の花・カスミソウを、このサイトで描いたしるし。市章や市の絵は使っていない。
// public/icon.svg は、これと同じ絵（直したら両方直す）
const STEMS =
  "M16 28.5V12M16 25Q9 22.5 6.8 18M16 25Q23 22.5 25.2 18M16 20Q12.5 17 10.6 12M16 20Q19.5 17 21.4 12";
const FLOWERS = [
  { x: 16, y: 7.6, r: 4 },
  { x: 9.6, y: 11.4, r: 3.6 },
  { x: 22.4, y: 11.4, r: 3.6 },
  { x: 6.6, y: 18.4, r: 3.3 },
  { x: 25.4, y: 18.4, r: 3.3 },
];

const petals = ({ x, y, r }: (typeof FLOWERS)[number]) =>
  Array.from({ length: 5 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
    return {
      cx: (x + r * 0.56 * Math.cos(angle)).toFixed(2),
      cy: (y + r * 0.56 * Math.sin(angle)).toFixed(2),
      r: (r * 0.46).toFixed(2),
    };
  });

export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#24407a" />
      <path d={STEMS} fill="none" stroke="#fff" strokeWidth="0.9" strokeLinecap="round" />
      {FLOWERS.flatMap(petals).map((p) => (
        <circle key={`${p.cx},${p.cy}`} {...p} fill="#fff" />
      ))}
      {FLOWERS.map(({ x, y, r }) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={(r * 0.3).toFixed(2)} fill="#e08a2c" />
      ))}
    </svg>
  );
}
