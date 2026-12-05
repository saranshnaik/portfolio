import Section from '@/components/Section';
import ProjectItem from './ProjectItem';
import { getProjects } from '../queries/get-projects';

export default async function ProjectGrid() {
  const projects = await getProjects();
  // Featured projects get full rows; the rest go in a collapsed compact list.
  // If nothing is marked featured, show everything in full.
  const anyFeatured = projects.some((p) => p.featured);
  const featured = anyFeatured ? projects.filter((p) => p.featured) : projects;
  const others = anyFeatured ? projects.filter((p) => !p.featured) : [];

  return (
    <Section id="projects" index="02" title="Projects">
      {projects.length === 0 ? (
        <p className="text-text-muted">No projects yet.</p>
      ) : (
        <>
          <ul className="flex flex-col gap-12">
            {featured.map((project) => (
              <ProjectItem key={project.id} project={project} />
            ))}
          </ul>

          {others.length > 0 && (
            <details className="group mt-12">
              <summary className="inline-flex items-center gap-2 py-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm text-text-muted hover:text-text transition-colors">
                <svg aria-hidden="true" className="w-3.5 h-3.5 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="group-open:hidden">Show {others.length} more projects</span>
                <span className="hidden group-open:inline">Hide other projects</span>
              </summary>
              <ul className="mt-4 divide-y divide-border border-t border-border">
                {others.map((project) => (
                  <ProjectItem key={project.id} project={project} compact />
                ))}
              </ul>
            </details>
          )}
        </>
      )}
    </Section>
  );
}
