export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-sm">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-border px-3 py-1">
          {item}
        </li>
      ))}
    </ul>
  );
}
