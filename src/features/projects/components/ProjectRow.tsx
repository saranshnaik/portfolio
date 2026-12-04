import type { Project } from '@/lib/db/schema';
import Badge from '@/components/Badge';
import { parseTechStack } from '@/lib/tech-stack';

// Compact one-row entry for non-featured projects.
export default function ProjectRow({ project }: { project: Project }) {
  const techStack = parseTechStack(project.techStack);
  const href = project.liveUrl || project.githubUrl;

  return (
    <li className="py-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-text">
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block hover:text-accent transition-colors">
              {project.title} <span aria-hidden="true">↗</span>
            </a>
          ) : (
            project.title
          )}
        </h3>
        <p className="text-sm text-text-muted mt-1">{project.tagline}</p>
      </div>
      {techStack.length > 0 && (
        <div className="flex flex-wrap gap-2 sm:justify-end sm:max-w-[45%] shrink-0">
          {techStack.map((tech) => (
            <Badge key={tech} label={tech} />
          ))}
        </div>
      )}
    </li>
  );
}
