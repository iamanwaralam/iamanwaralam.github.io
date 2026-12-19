import { motion } from 'framer-motion';
import { SEO, ProfilePanel } from '@/components/common';
import { PortfolioLayout } from '@/components/layout';
import { SKILLS, SKILL_CATEGORIES } from '@/data/skills';
import { SkillTile } from '@/sections/skills/SkillTile';
import { staggerContainer } from '@/animations/variants';

export function SkillsPage() {
  return (
    <PortfolioLayout>
      <SEO title="Skills" description={SKILLS.map((skill) => skill.name).join(', ')} path="/skills" />
      <h1 className="sr-only">Skills</h1>
      <div className="space-y-4">
        {SKILL_CATEGORIES.map((category) => {
          const items = SKILLS.filter((skill) => skill.category === category);
          return (
            <ProfilePanel key={category} title={`${category} · ${items.length}`}>
              <motion.div variants={staggerContainer(0.03)} initial="hidden" animate="visible" className="grid grid-cols-2 gap-3 p-4 md:grid-cols-3 xl:grid-cols-4">
                {items.map((skill) => <SkillTile key={skill.name} name={skill.name} />)}
              </motion.div>
            </ProfilePanel>
          );
        })}
      </div>
    </PortfolioLayout>
  );
}

export default SkillsPage;
