import { db } from '@/lib/db';
import { profile } from '@/lib/db/schema';
import Section from '@/components/Section';
import Row from '@/components/Row';
import { education } from '@/content/site';

export default async function About() {
  const profileData = await db.select().from(profile).limit(1).then((rows) => rows[0]);

  if (!profileData || !profileData.bio) return null;

  return (
    <Section id="about" index="01" title="About">
      <div className="space-y-4 text-base leading-7 text-text">
        {profileData.bio.split('\n').map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {education.length > 0 && (
        <ul className="mt-10 flex flex-col gap-6" aria-label="Education">
          {education.map((e) => (
            <Row as="li" key={e.degree} label={e.period}>
              <p className="text-base font-medium text-text">{e.degree}</p>
              <p className="text-base text-text-muted">{e.school}</p>
              <p className="mt-1 text-sm text-text-muted">{e.detail}</p>
            </Row>
          ))}
        </ul>
      )}
    </Section>
  );
}
