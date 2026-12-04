import type { Project } from '@/lib/db/schema';
import ClampedText from '@/components/ClampedText';
import ExternalLink from '@/components/ExternalLink';
import TechList from '@/components/TechList';
import { parseTechStack } from '@/lib/tech-stack';

// One project as a row: title + links, tagline, description, tech line.
// `compact` (the "more projects" list) drops the description.
export default function ProjectItem({ project, compact = false }: { project: Project; compact?: boolean }) {
  const techStack = parseTechStack(project.techStack);

  return (
    <li className={compact ? 'py-5' : ''}>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-medium text-text">{project.title}</h3>
        <div className="flex shrink-0 gap-4 text-sm text-text-muted">
          {project.liveUrl && <ExternalLink href={project.liveUrl}>Live</ExternalLink>}
          {project.githubUrl && <ExternalLink href={project.githubUrl}>GitHub</ExternalLink>}
        </div>
      </div>
      {project.tagline && <p className="mt-1 text-base text-text-muted">{project.tagline}</p>}
      {!compact && (
        <ClampedText
          text={project.description}
          wrapperClassName="mt-3"
          className="text-sm leading-6 text-text-muted"
        />
      )}
      <TechList items={techStack} className={compact ? 'mt-1' : 'mt-3'} />
    </li>
  );
}
