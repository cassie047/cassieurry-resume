type MoreProps = {
  label: string;
  children: React.ReactNode;
};

// Hides extra detail until asked. The > matches the cat's terminal prompt face.
export default function More({ label, children }: MoreProps) {
  return (
    <details className="group mt-5">
      <summary className="w-fit cursor-pointer list-none font-medium text-accent hover:underline [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden="true"
          className="mr-2 inline-block font-mono transition-transform group-open:rotate-90 motion-reduce:transition-none"
        >
          &gt;
        </span>
        {label}
      </summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}
