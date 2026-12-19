import { motion } from 'framer-motion';
import { SEO, ProfilePanel } from '@/components/common';
import { PortfolioLayout } from '@/components/layout';
import { EXPERIENCE } from '@/data/experience';
import { TimelineItem } from '@/sections/experience/TimelineItem';
import { staggerContainer } from '@/animations/variants';

export function ExperiencePage() {
  return (
    <PortfolioLayout>
      <SEO title="Experience" description={EXPERIENCE[0].responsibilities[0]} path="/experience" />
      <ProfilePanel title="Experience" pageHeading>
        <motion.ol variants={staggerContainer(0.05)} initial="hidden" animate="visible" className="relative m-4 flex flex-col gap-4 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-border sm:before:left-5">
          {EXPERIENCE.map((item) => <TimelineItem key={`${item.company}-${item.role}`} item={item} />)}
        </motion.ol>
      </ProfilePanel>
    </PortfolioLayout>
  );
}

export default ExperiencePage;
