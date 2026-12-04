import Container from '@/components/Container';
import SectionHeading from '@/components/SectionHeading';
import { highlights } from '@/content/site';

export default function Achievements() {
  if (highlights.length === 0) return null;

  return (
    <section id="achievements" className="py-16 md:py-24">
      <Container>
        <SectionHeading title="Publications & Achievements" />
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((h) => (
            <li key={h.title} className="flex flex-col bg-surface border border-border rounded-xl p-6">
              <span className="self-start mb-3 px-2.5 py-0.5 rounded-full text-xs font-medium text-accent border border-border">
                {h.kind}
              </span>
              <h3 className="text-base font-semibold text-text leading-snug">{h.title}</h3>
              <p className="text-sm text-text-muted mt-2">{h.meta}</p>
              {h.detail && <p className="text-sm text-text-muted mt-2">{h.detail}</p>}
              {h.url && (
                <a
                  href={h.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-4 self-start text-sm font-medium text-text hover:text-accent transition-colors"
                >
                  <span className="inline-block py-1">
                    {h.urlLabel ?? 'Link'} <span aria-hidden="true">↗</span>
                  </span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
