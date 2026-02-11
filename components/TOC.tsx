export type TocItem = { id: string; label: string };

export default function TOC({ items }: { items: TocItem[] }) {
  return (
    <aside className="rounded-xl border bg-white p-4">
      <p className="font-semibold">목차</p>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        {items.map((item) => (
          <li key={item.id}>
            <a className="hover:text-primary" href={`#${item.id}`}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
