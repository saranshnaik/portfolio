import { db } from '@/lib/db';
import { experiences } from '@/lib/db/schema';
import { asc } from 'drizzle-orm';
import Section from '@/components/Section';
import ExperienceCard from './ExperienceCard';

export default async function Experience() {
  const expData = await db.select().from(experiences).orderBy(asc(experiences.displayIndex));

  return (
    <Section id="experience" index="03" title="Experience">
      {expData.length === 0 ? (
        <p className="text-text-muted">No experience added yet.</p>
      ) : (
        <ul className="flex flex-col gap-12">
          {expData.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </ul>
      )}
    </Section>
  );
}
