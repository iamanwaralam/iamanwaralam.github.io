import { Download, MapPin, Radio, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SocialLinks } from '@/components/common';
import { Button } from '@/components/ui/button';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { RESUME_URL } from '@/data/navigation';

const liveApps = PROJECTS.filter((project) => project.stores?.length || project.liveUrl).length;

export function ProfileSidebar({ nameAsHeading = false }: { nameAsHeading?: boolean }) {
  const Name = nameAsHeading ? 'h1' : 'p';
  return (
    <aside className="lg:sticky lg:top-20 lg:self-start" aria-label="Profile">
      <div className="flex gap-4 lg:block">
        <img
          src="/profile/anwar-hero.webp"
          alt={`${PROFILE.name}, ${PROFILE.primaryRole}`}
          className="size-24 shrink-0 rounded-full border border-border object-cover sm:size-32 lg:size-full lg:max-w-[260px]"
        />
        <div className="min-w-0 lg:mt-4">
          <Name className="font-display text-2xl font-semibold leading-tight">{PROFILE.name}</Name>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{PROFILE.roles[0]}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" />{PROFILE.location}</span>
            <span className="inline-flex items-center gap-1.5"><Radio className="size-4 text-accent" />{PROFILE.availability.join(' · ')}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button asChild size="sm">
          <Link to="/#contact"><Send />Hire me</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <a href={RESUME_URL} download><Download />Download CV</a>
        </Button>
      </div>

      <p className="mt-4 border-y border-border py-3 text-sm text-muted-foreground">
        <strong className="font-semibold text-foreground">{PROJECTS.length}</strong> projects ·{' '}
        <strong className="font-semibold text-foreground">{liveApps}</strong> live apps &amp; sites
      </p>

      <SocialLinks className="mt-4 flex-wrap" size="sm" />
    </aside>
  );
}
