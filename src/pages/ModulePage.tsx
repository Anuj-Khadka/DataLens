import { Link, useParams } from 'react-router-dom';
import { ENVIRONMENTS } from '../content/environments';
import { metaForSlug } from '../content/catalog';
import { getModule } from '../content/modules';
import { getInteraction } from '../features/registry';
import ModuleShell from '../components/ModuleShell';
import Container from '../components/Container';
import NotFound from './NotFound';

export default function ModulePage() {
  const { slug } = useParams<{ slug: string }>();
  const meta = slug ? metaForSlug(slug) : undefined;

  // Unknown slug -> 404.
  if (!meta) return <NotFound />;

  const module = getModule(meta.slug);
  const Interaction = module ? getInteraction(module.interactionId) : undefined;

  // Fully built module -> render the interactive shell.
  if (module && Interaction) {
    return <ModuleShell module={module} Interaction={Interaction} />;
  }

  // Known but not yet built -> a tasteful "in development" placeholder.
  const env = ENVIRONMENTS[meta.environment];
  return (
    <div>
      <div className={env.band}>
        <Container className="py-12">
          <div className="mb-3.5 flex items-center gap-2.5">
            <span className={`rounded-lg px-2.5 py-1.5 font-mono text-sm font-semibold ${env.chip}`}>
              {meta.exhibitTag}
            </span>
            <span className="font-mono text-[13px] font-semibold">{env.label.toUpperCase()}</span>
          </div>
          <h1 className="headline m-0 text-5xl sm:text-7xl">{meta.title}</h1>
        </Container>
      </div>
      <Container className="py-14">
        <div className="max-w-[640px] rounded-card border border-dashed border-line bg-card/70 p-8 shadow-soft">
          <div className="eyebrow mb-2">Exhibit in development</div>
          <p className="text-lg leading-relaxed">{meta.summary}</p>
          <p className="mt-4 text-base leading-relaxed text-ink-soft">
            This exhibit is being built. The interactive workspace and its feedback will appear here
            once it&rsquo;s ready.
          </p>
          <Link
            to={env.path}
            className="mt-6 inline-block rounded-full border border-line bg-card px-5 py-2.5 font-bold text-ink no-underline shadow-soft"
          >
            ← Back to {env.label}
          </Link>
        </div>
      </Container>
    </div>
  );
}
