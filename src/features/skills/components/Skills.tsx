import Section from '@/components/Section';
import Row from '@/components/Row';
import { skills } from '@/content/site';

export default function Skills() {
  if (skills.length === 0) return null;

  return (
    <Section id="skills" index="05" title="Skills">
      <dl className="flex flex-col gap-5">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-8">
            <dt className="font-mono text-[13px] leading-6 text-text-muted">{s.group}</dt>
            <dd className="text-base leading-6 text-text">{s.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
