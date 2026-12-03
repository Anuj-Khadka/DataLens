import { Link } from 'react-router-dom';
import Container from '../components/Container';

/** A simple in-development page for routes whose full content comes in a later step. */
export default function Placeholder({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Container className="py-16">
      <div className="eyebrow mb-3">{eyebrow}</div>
      <h1 className="headline m-0 text-5xl sm:text-6xl">{title}</h1>
      <p className="mt-6 max-w-[640px] text-lg leading-relaxed">{description}</p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-full bg-gradient-to-br from-detective to-detective-deep px-5 py-2.5 font-bold text-[#3a1c00] no-underline shadow-soft"
      >
        ← Back home
      </Link>
    </Container>
  );
}
