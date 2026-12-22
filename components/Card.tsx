// A solid panel that keeps the background pattern from showing behind text.
export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-card p-6 sm:p-8">
      {children}
    </section>
  );
}
