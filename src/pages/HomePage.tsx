import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Briefcase, CheckCircle2, Clock } from 'lucide-react';
import { SEO, ProfilePanel, Icon } from '@/components/common';
import { STORE_META } from '@/components/common/StoreIcon';
import { PortfolioLayout } from '@/components/layout';
import { Badge } from '@/components/ui/badge';
import { ABOUT_STORY, HIGHLIGHTS } from '@/data/about';
import { EXPERIENCE } from '@/data/experience';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { SERVICES } from '@/data/services';
import { TESTIMONIALS } from '@/data/testimonials';
import { hasCaseStudy } from '@/data/caseStudies';
import { ContactForm } from '@/sections/contact/ContactForm';
import { ContactInfo } from '@/sections/contact/ContactInfo';
import { getPersonJsonLd } from '@/utils';

const routeAnchors: Record<string, string> = {
  projects: '/projects', experience: '/experience', skills: '/skills', certifications: '/certificates',
};

// Phrases from the bio shown in bold. Text is matched as-is, so the bio wording never changes.
const BIO_HIGHLIGHTS = ['full-stack web developer', '35% faster', 'zero-downtime migration', 'technical SEO'];

function HighlightedText({ text, phrases }: { text: string; phrases: string[] }) {
  const pattern = new RegExp(`(${phrases.map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
  return (
    <>
      {text.split(pattern).map((part, index) =>
        index % 2 === 1 ? <strong key={index} className="font-semibold text-foreground">{part}</strong> : part,
      )}
    </>
  );
}

function LegacyAnchorRedirect() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const route = routeAnchors[hash.slice(1)];
    if (route) navigate(route, { replace: true });
  }, [hash, navigate]);
  return null;
}

export function HomePage() {
  const featured = PROJECTS.filter((project) => project.featured);
  const shipping = PROJECTS.filter((project) => project.status);
  return (
    <PortfolioLayout nameAsHeading>
      <SEO path="/" jsonLd={getPersonJsonLd()} />
      <LegacyAnchorRedirect />
      <div className="space-y-4">
        <ProfilePanel title="README.md" id="about" className="scroll-mt-20">
          <div className="space-y-5 p-5 sm:p-6">
            <p className="border-l-2 border-primary pl-4 text-[0.95rem] leading-7 text-foreground/80 sm:text-base sm:leading-8">
              <HighlightedText text={PROFILE.bio} phrases={BIO_HIGHLIGHTS} />
            </p>
            <div className="space-y-4 text-sm leading-7 text-muted-foreground">{ABOUT_STORY.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            <div className="grid gap-3 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2">
              {HIGHLIGHTS.map((highlight) => <div key={highlight.title} className="flex gap-3 rounded-md border border-border bg-muted/30 p-3 transition-colors hover:border-primary/40"><span className="grid size-8 shrink-0 place-items-center rounded-md bg-primary/10 text-primary"><Icon name={highlight.icon} className="size-4" /></span><div><h3 className="text-sm font-semibold">{highlight.title}</h3><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{highlight.description}</p></div></div>)}
            </div>
          </div>
        </ProfilePanel>

        <ProfilePanel title="Shipping now">
          <div className="divide-y divide-border">
            {shipping.map((project) => (
              <article key={project.slug} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <Link to={`/projects/${project.slug}`} className="font-display font-semibold text-primary-text hover:underline">{project.title}</Link>
                  <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">{project.stores?.length || project.liveUrl ? <CheckCircle2 className="size-3.5 shrink-0 text-accent" /> : <Clock className="size-3.5 shrink-0" />}{project.status}</p>
                </div>
                {(project.stores?.length || project.liveUrl) && (
                  <div className="flex shrink-0 flex-wrap gap-x-3 gap-y-1.5">
                    {project.stores?.map(({ store, href }) => {
                      const meta = STORE_META[store];
                      const Store = meta.icon;
                      return <a key={store} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} on ${meta.label}`} className="inline-flex items-center gap-1.5 text-xs font-medium hover:text-primary-text"><Store className="size-3.5" />{meta.label}</a>;
                    })}
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-medium hover:text-primary-text">Visit live site <ArrowUpRight className="size-3.5" /></a>}
                  </div>
                )}
              </article>
            ))}
          </div>
        </ProfilePanel>

        <ProfilePanel title="Featured projects" id="projects" className="scroll-mt-20"><div className="grid gap-px bg-border sm:grid-cols-2">{featured.map((project) => <article key={project.slug} className="bg-card p-4">{hasCaseStudy(project.slug) ? <Link to={`/projects/${project.slug}`} className="font-semibold text-primary-text hover:underline">{project.title}</Link> : <h3 className="font-semibold">{project.title}</h3>}<p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p><div className="mt-3 flex flex-wrap gap-1.5">{project.tech.slice(0, 4).map((tech) => <Badge key={tech} variant="outline">{tech}</Badge>)}</div></article>)}</div></ProfilePanel>

        <ProfilePanel title="Experience" id="experience" className="scroll-mt-20"><div className="divide-y divide-border">{EXPERIENCE.slice(0, 2).map((item) => <div key={`${item.company}-${item.role}`} className="flex gap-3 p-4"><Briefcase className="mt-0.5 size-4 shrink-0 text-primary" /><div><h3 className="font-semibold">{item.role}</h3><p className="text-sm text-primary-text">{item.company}</p><p className="mt-1 font-mono text-xs text-muted-foreground">{item.period} · {item.location}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.responsibilities[0]}</p></div></div>)}<div className="p-4"><Link to="/experience" className="inline-flex items-center gap-1 text-sm font-medium text-primary-text hover:underline">Experience <ArrowUpRight className="size-4" /></Link></div></div></ProfilePanel>

        <ProfilePanel title="Services" id="services" className="scroll-mt-20"><div className="grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-3">{SERVICES.map((service) => <div key={service.slug} className="bg-card p-4"><Icon name={service.icon} className="size-4 text-primary" /><h3 className="mt-2 font-semibold">{service.title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{service.description}</p></div>)}</div></ProfilePanel>

        <ProfilePanel title="Testimonials" id="testimonials" className="scroll-mt-20"><div className="grid gap-px bg-border lg:grid-cols-3">{TESTIMONIALS.map((testimonial) => <figure key={testimonial.name} className="bg-card p-4"><blockquote className="text-sm leading-relaxed text-muted-foreground">“{testimonial.quote}”</blockquote><figcaption className="mt-3 text-sm font-semibold">{testimonial.name}<span className="block font-normal text-muted-foreground">{[testimonial.role, testimonial.company].filter(Boolean).join(' · ')}</span></figcaption></figure>)}</div></ProfilePanel>

        <ProfilePanel title="Contact" id="contact" className="scroll-mt-20"><div className="grid gap-6 p-4 lg:grid-cols-[0.8fr_1.2fr]"><ContactInfo /><ContactForm /></div></ProfilePanel>
      </div>
    </PortfolioLayout>
  );
}

export default HomePage;
