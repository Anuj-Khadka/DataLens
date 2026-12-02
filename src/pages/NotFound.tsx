import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="border-2 border-ink bg-card p-8">
      <p className="eyebrow">Error 404</p>
      <h1 className="headline mt-3 text-4xl">Page not found</h1>
      <p className="mt-4 max-w-prose">
        That exhibit doesn&rsquo;t exist yet. Head back to the entrance.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block border-2 border-ink bg-detective px-5 py-2 font-mono text-sm font-semibold uppercase text-ink no-underline"
      >
        Return home
      </Link>
    </div>
  );
}
