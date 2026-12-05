import type { Project } from '@/lib/db/schema';
import ClampedText from '@/components/ClampedText';
import ExternalLink from '@/components/ExternalLink';
import TechList from '@/components/TechList';
import { parseTechStack } from '@/lib/tech-stack';
import { projectHighlights } from '@/content/site';

// One project as a row: title + links, key result, tagline, description, tech line.
// Featured rows get a soft hover surface; `compact` (the "more projects" list) drops the description.
export default function ProjectItem({ project, compact = false }: { project: Project; compact?: boolean }) {
  const techStack = parseTechStack(project.techStack);
  const highlight = compact ? undefined : projectHighlights[project.slug];

  return (
    <li
      className={
        compact
          ? 'py-5'
          : 'group -mx-5 rounded-lg border border-transparent px-5 py-5 transition-colors hover:border-border hover:bg-surface'
      }
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-base font-medium text-text transition-colors group-hover:text-accent">{project.title}</h3>
        <div className="flex shrink-0 gap-4 text-sm text-text-muted">
          {project.liveUrl && <ExternalLink href={project.liveUrl}>Live</ExternalLink>}
          {project.githubUrl && <ExternalLink href={project.githubUrl}>GitHub</ExternalLink>}
        </div>
      </div>
      {highlight && <p className="mt-1 font-mono text-[13px] leading-6 text-accent">{highlight}</p>}
      {project.tagline && <p className="mt-1 text-base text-text-muted">{project.tagline}</p>}
      {!compact && (
        <ClampedText text={project.description} wrapperClassName="mt-3" className="text-sm leading-6 text-text-muted" />
      )}
      <TechList items={techStack} className={compact ? 'mt-1' : 'mt-3'} />
    </li>
  );
}
