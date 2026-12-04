import Container from '@/components/Container';
import SectionHeading from '@/components/SectionHeading';
import ProjectCard from './ProjectCard';
import ProjectRow from './ProjectRow';
import { getProjects } from '../queries/get-projects';

export default async function ProjectGrid() {
  const projects = await getProjects();
  // Featured projects get full cards; the rest go in a collapsed compact list.
  // If nothing is marked featured, show everything as cards.
  const anyFeatured = projects.some((p) => p.featured);
  const featured = anyFeatured ? projects.filter((p) => p.featured) : projects;
  const others = anyFeatured ? projects.filter((p) => !p.featured) : [];

  return (
    <section id="projects" className="py-16 md:py-24">
      <Container>
        <SectionHeading title="Projects" />

        {projects.length === 0 ? (
          <p className="text-text-muted text-lg">No projects yet.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:[&>*:last-child:nth-child(odd)]:col-span-2">
              {featured.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>

            {others.length > 0 && (
              <details className="group mt-10">
                <summary className="inline-flex items-center gap-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-3 rounded-lg border border-border bg-surface hover:bg-surface-hover text-text font-medium transition-colors">
                  <svg aria-hidden="true" className="w-4 h-4 transition-transform group-open:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="group-open:hidden">Show {others.length} more projects</span>
                  <span className="hidden group-open:inline">Hide other projects</span>
                </summary>
                <ul className="mt-6 divide-y divide-border border-y border-border">
                  {others.map((project) => (
                    <ProjectRow key={project.id} project={project} />
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
      </Container>
    </section>
  );
}
