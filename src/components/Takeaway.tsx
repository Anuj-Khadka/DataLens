/** The dark takeaway card: the single transferable lesson of a module. */
export default function Takeaway({ children }: { children: string }) {
  return (
    <section className="border-2 border-ink bg-ink p-6 text-paper">
      <div className="eyebrow mb-2.5 text-detective">Takeaway</div>
      <p className="m-0 text-lg font-bold leading-snug">{children}</p>
    </section>
  );
}
