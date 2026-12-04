import type { Experience } from '@/lib/db/schema';
import Row from '@/components/Row';
import ExternalLink from '@/components/ExternalLink';
import TechList from '@/components/TechList';
import { parseTechStack } from '@/lib/tech-stack';

// One role as a Row: dates in the label column; role, company, bullets and tech on the right.
export default function ExperienceCard({ experience }: { experience: Experience }) {
  const techStack = parseTechStack(experience.techStack);
  // One line per achievement: several lines render as a bullet list.
  const lines = experience.description.split('\n').map((l) => l.trim()).filter(Boolean);

  return (
    <Row as="li" label={experience.duration}>
      <h3 className="text-base font-medium text-text">{experience.role}</h3>
      <p className="text-base text-text-muted">
        {experience.companyUrl ? (
          <ExternalLink href={experience.companyUrl}>{experience.company}</ExternalLink>
        ) : (
          experience.company
        )}
      </p>
      {lines.length > 1 ? (
        <ul className="mt-3 space-y-1.5 pl-4 list-disc marker:text-text-muted/50 text-sm leading-6 text-text-muted">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-6 text-text-muted">{experience.description}</p>
      )}
      <TechList items={techStack} className="mt-3" />
    </Row>
  );
}
