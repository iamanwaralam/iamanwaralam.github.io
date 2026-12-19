import { motion } from 'framer-motion';
import { SEO, ProfilePanel } from '@/components/common';
import { PortfolioLayout } from '@/components/layout';
import { PROJECTS } from '@/data/projects';
import { ProjectCard } from '@/sections/projects/ProjectCard';
import { staggerContainer } from '@/animations/variants';

export function ProjectsPage() {
  return (
    <PortfolioLayout>
      <SEO title="Projects" description={PROJECTS[0].description} path="/projects" />
      <ProfilePanel title="Projects">
        <motion.div variants={staggerContainer(0.04)} initial="hidden" animate="visible" className="grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </motion.div>
      </ProfilePanel>
    </PortfolioLayout>
  );
}

export default ProjectsPage;
