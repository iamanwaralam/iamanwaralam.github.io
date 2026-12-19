import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { SEO, ProfilePanel } from '@/components/common';
import { PortfolioLayout } from '@/components/layout';
import { EDUCATION } from '@/data/about';
import { CERTIFICATIONS } from '@/data/certifications';
import { CertCard } from '@/sections/certifications/CertCard';
import { fadeUp, staggerContainer } from '@/animations/variants';

export function CertificatesPage() {
  return (
    <PortfolioLayout>
      <SEO title="Certificates" description={CERTIFICATIONS.map((cert) => cert.title).join(', ')} path="/certificates" />
      <div className="space-y-4">
        <ProfilePanel title="Certificates" pageHeading>
          <motion.div variants={staggerContainer(0.05)} initial="hidden" animate="visible" className="grid gap-4 p-4 md:grid-cols-2">
            {CERTIFICATIONS.map((cert) => <CertCard key={cert.title} cert={cert} />)}
          </motion.div>
        </ProfilePanel>
        <ProfilePanel title="Education">
          <motion.ul variants={staggerContainer(0.05)} initial="hidden" animate="visible" className="divide-y divide-border">
            {EDUCATION.map((education) => (
              <motion.li key={education.degree} variants={fadeUp} className="flex gap-3 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><GraduationCap className="size-4" /></span>
                <div><p className="font-medium">{education.degree}</p><p className="text-sm text-muted-foreground">{education.institution}{education.period ? ` · ${education.period}` : ''}</p></div>
              </motion.li>
            ))}
          </motion.ul>
        </ProfilePanel>
      </div>
    </PortfolioLayout>
  );
}

export default CertificatesPage;
