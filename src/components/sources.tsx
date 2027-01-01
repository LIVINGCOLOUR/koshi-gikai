import type { Source } from "@/data/sources";

export function Sources({ items }: { items: Source[] }) {
  return (
    <section className="mt-10 text-sm">
      <h2 className="text-base">もとの資料</h2>
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item.url}>
            <a href={item.url} target="_blank" rel="noreferrer" className="link">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
