import { NavLink } from 'react-router-dom';
import { CommandPaletteTrigger } from '@/components/command-palette';
import { ThemeToggle } from '@/components/common';
import { CERTIFICATIONS } from '@/data/certifications';
import { EXPERIENCE } from '@/data/experience';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { SKILLS } from '@/data/skills';
import { getPosts } from '@/utils';
import { cn } from '@/lib/utils';

const postCount = getPosts().length;

const allTabs = [
  { label: 'Overview', to: '/', end: true },
  { label: 'Projects', to: '/projects', count: PROJECTS.length },
  { label: 'Experience', to: '/experience', count: EXPERIENCE.length },
  { label: 'Skills', to: '/skills', count: SKILLS.length },
  { label: 'Blog', to: '/blog', count: postCount },
  { label: 'Certificates', to: '/certificates', count: CERTIFICATIONS.length },
] as const;

// Hide the Blog tab until there is at least one post.
const tabs = allTabs.filter((tab) => tab.to !== '/blog' || postCount > 0);

export function ProfileTabs() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex min-h-14 max-w-[1280px] items-center gap-3 px-4 sm:px-6">
        <NavLink to="/" className="flex shrink-0 items-center gap-2 py-2" aria-label="Anwar Alam home">
          <img
            src="/profile/anwar-hero.webp"
            alt=""
            className="size-8 rounded-full border border-border object-cover"
          />
          <span className="hidden font-display text-sm font-semibold sm:inline">{PROFILE.name}</span>
        </NavLink>

        <nav className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Portfolio">
          <ul className="flex min-w-max items-stretch">
            {tabs.map((tab) => (
              <li key={tab.to}>
                <NavLink
                  to={tab.to}
                  end={'end' in tab ? tab.end : false}
                  className={({ isActive }) =>
                    cn(
                      'relative flex min-h-14 items-center gap-1.5 px-3 text-sm text-muted-foreground transition-colors hover:text-foreground',
                      isActive && 'font-medium text-foreground after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-primary',
                    )
                  }
                >
                  {tab.label}
                  {'count' in tab && (
                    <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-[0.65rem] leading-none text-muted-foreground">
                      {tab.count}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <CommandPaletteTrigger className="hidden lg:flex" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
