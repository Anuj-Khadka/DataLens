import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="m-6 panel p-8 sm:m-10">
      <p className="eyebrow">Error 404</p>
      <h1 className="headline mt-3 text-4xl">Page not found</h1>
      <p className="mt-4 max-w-prose text-ink-soft">
        That exhibit doesn&rsquo;t exist yet. Head back to the entrance.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-full bg-gradient-to-br from-detective to-detective-deep px-5 py-2.5 font-mono text-sm font-semibold uppercase text-[#3a1c00] no-underline shadow-soft"
      >
        Return home
      </Link>
    </div>
  );
}
