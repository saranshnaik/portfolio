import Container from '@/components/Container';
import SectionHeading from '@/components/SectionHeading';
import Badge from '@/components/Badge';
import { skills } from '@/content/site';

export default function Skills() {
  if (skills.length === 0) return null;

  return (
    <section id="skills" className="py-16 md:py-24">
      <Container>
        <SectionHeading title="Skills" />
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="text-sm font-semibold text-text mb-3">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <Badge key={item} label={item} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
