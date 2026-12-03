/** The dark takeaway card: the single transferable lesson of a module. */
export default function Takeaway({ children }: { children: string }) {
  return (
    <section className="rounded-card bg-gradient-to-br from-[#201c38] to-[#2d2550] p-6 text-paper shadow-lift">
      <div className="eyebrow mb-2.5 text-detective">Takeaway</div>
      <p className="m-0 text-lg font-bold leading-snug">{children}</p>
    </section>
  );
}
