/**
 * A mono exhibit-tag chip, e.g. "D2", "S1", "C1".
 * `tone="chip"` is the filled ink chip used on colored bands; `tone="inline"`
 * is bare colored text used inside lists and links.
 */
export default function ExhibitTag({
  tag,
  className = '',
  tone = 'chip',
}: {
  tag: string;
  className?: string;
  tone?: 'chip' | 'inline';
}) {
  if (tone === 'inline') {
    return <span className={`font-mono font-semibold ${className}`}>{tag}</span>;
  }
  return (
    <span
      className={`inline-block rounded-lg border border-line px-2.5 py-1 font-mono text-sm font-semibold ${className}`}
    >
      {tag}
    </span>
  );
}
