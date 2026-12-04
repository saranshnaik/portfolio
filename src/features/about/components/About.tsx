import { db } from '@/lib/db';
import { profile } from '@/lib/db/schema';
import Container from '@/components/Container';
import SectionHeading from '@/components/SectionHeading';
import { education } from '@/content/site';

export default async function About() {
  const profileData = await db.select().from(profile).limit(1).then(rows => rows[0]);

  if (!profileData || !profileData.bio) return null;

  return (
    <section id="about" className="py-16 md:py-24">
      <Container>
        <SectionHeading title="About" />
        <div className="max-w-3xl">
          {profileData.bio.split('\n').map((paragraph, idx) => (
            <p key={idx} className="text-text-muted text-lg leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}
        </div>

        {education.length > 0 && (
          <div className="max-w-3xl mt-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-muted mb-3">Education</h3>
            <ul className="flex flex-col gap-4">
              {education.map((e) => (
                <li key={e.degree} className="bg-surface border border-border rounded-xl p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <p className="font-semibold text-text">{e.degree}</p>
                    <p className="text-text-muted">{e.school}</p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <p className="text-sm font-medium text-text">{e.period}</p>
                    <p className="text-sm text-accent font-medium">{e.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
