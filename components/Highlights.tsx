import More from "@/components/More";

type HighlightsProps = {
  items: string[];
  label: string;
};

// Shows the first highlight and puts the rest behind a toggle.
export default function Highlights({ items, label }: HighlightsProps) {
  const [first, ...rest] = items;

  return (
    <>
      <p className="mt-4 max-w-prose leading-relaxed">{first}</p>
      {rest.length > 0 && (
        <More label={label}>
          <ul className="max-w-prose list-disc space-y-3 pl-5 leading-relaxed">
            {rest.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </More>
      )}
    </>
  );
}
