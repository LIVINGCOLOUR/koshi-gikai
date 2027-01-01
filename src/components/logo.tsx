// 議場の席を半円に並べたしるし。真ん中の1つは、見ている人
const ROWS = [
  { r: 13, n: 7 },
  { r: 7.5, n: 4 },
];

export function LogoMark({ size = 32 }: { size?: number }) {
  const seats = ROWS.flatMap(({ r, n }) =>
    Array.from({ length: n }, (_, i) => {
      const angle = Math.PI - (Math.PI * i) / (n - 1);
      return { x: 16 + r * Math.cos(angle), y: 19 - r * Math.sin(angle) };
    }),
  );
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      {seats.map(({ x, y }) => (
        <circle
          key={`${x.toFixed(2)},${y.toFixed(2)}`}
          cx={x.toFixed(2)}
          cy={y.toFixed(2)}
          r="2.1"
          fill="#24407a"
        />
      ))}
      <circle cx="16" cy="26" r="3.2" fill="#e08a2c" />
    </svg>
  );
}
