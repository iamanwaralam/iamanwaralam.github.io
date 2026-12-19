import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { SEO, ProfilePanel } from '@/components/common';
import { PortfolioLayout } from '@/components/layout';
import { PROJECTS } from '@/data/projects';
import { SITE } from '@/data/site';
import { ProjectCard } from '@/sections/projects/ProjectCard';
import { ProjectFilters } from '@/sections/projects/ProjectFilters';
import { staggerContainer } from '@/animations/variants';
import type { Project } from '@/data/types';

const ALL = 'All';
const FILTERS = [ALL, 'Web Apps', 'Mobile Apps', 'Windows', 'Linux', 'E-commerce'] as const;
type ProjectFilter = (typeof FILTERS)[number];

function matchesFilter(project: Project, filter: ProjectFilter): boolean {
  if (filter === ALL) return true;
  if (filter === 'Web Apps') return project.category === 'Web';
  if (filter === 'Mobile Apps') return project.category === 'Mobile';
  if (filter === 'E-commerce') return project.category === 'E-commerce';

  const platform = filter.toLowerCase();
  return Boolean(
    project.stores?.some(({ store }) =>
      platform === 'windows'
        ? store === 'windows' || store === 'microsoft'
        : store === 'linux',
    ) || project.tech.some((tech) => tech.toLowerCase().includes(platform)),
  );
}

export function ProjectsPage() {
  const [filter, setFilter] = useState<ProjectFilter>(ALL);
  const [query, setQuery] = useState('');
  const filteredProjects = useMemo(() => {
    const search = query.trim().toLowerCase();
    return PROJECTS.filter((project) =>
      matchesFilter(project, filter) &&
      (!search ||
        project.title.toLowerCase().includes(search) ||
        project.description.toLowerCase().includes(search) ||
        project.tech.some((tech) => tech.toLowerCase().includes(search))),
    );
  }, [filter, query]);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: PROJECTS.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `${SITE.url}/projects/${project.slug}`,
    })),
  };
  return (
    <PortfolioLayout>
      <SEO title="Projects" description={PROJECTS[0].description} path="/projects" jsonLd={jsonLd} />
      <ProfilePanel title="Projects" pageHeading>
        <div className="border-b border-border p-4">
          <ProjectFilters
            categories={[...FILTERS]}
            active={filter}
            onCategory={(category) => setFilter(category as ProjectFilter)}
            query={query}
            onQuery={setQuery}
          />
        </div>
        {filteredProjects.length > 0 ? (
          <motion.div key={`${filter}-${query}`} variants={staggerContainer(0.04)} initial="hidden" animate="visible" className="grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center gap-3 p-12 text-center text-muted-foreground">
            <SearchX className="size-7" />
            <p className="text-sm">No projects match &ldquo;{query}&rdquo;.</p>
            <button type="button" onClick={() => { setFilter(ALL); setQuery(''); }} className="text-sm font-medium text-primary-text hover:underline">
              Clear filters
            </button>
          </div>
        )}
      </ProfilePanel>
    </PortfolioLayout>
  );
}

export default ProjectsPage;
