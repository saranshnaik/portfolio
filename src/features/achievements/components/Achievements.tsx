import Section from '@/components/Section';
import Row from '@/components/Row';
import ExternalLink from '@/components/ExternalLink';
import { highlights } from '@/content/site';

export default function Achievements() {
  if (highlights.length === 0) return null;

  return (
    <Section id="achievements" index="04" title="Publications & Achievements">
      <ul className="flex flex-col gap-10">
        {highlights.map((h) => (
          <Row as="li" key={h.title} label={h.date}>
            <h3 className="text-base font-medium text-text">{h.title}</h3>
            <p className="text-sm leading-6 text-text-muted">
              {h.kind} · {h.meta}
            </p>
            {h.detail && <p className="mt-1 text-sm leading-6 text-text-muted">{h.detail}</p>}
            {h.url && (
              <p className="mt-1 text-sm">
                <ExternalLink href={h.url} className="text-text">
                  {h.urlLabel ?? 'Link'}
                </ExternalLink>
              </p>
            )}
          </Row>
        ))}
      </ul>
    </Section>
  );
}
