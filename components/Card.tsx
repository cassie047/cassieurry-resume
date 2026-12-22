// A see-through panel. Below 80% opacity, links over the cat are too faint to read.
export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-border bg-card/80 p-6 backdrop-blur-xs sm:p-10">
      {children}
    </section>
  );
}
