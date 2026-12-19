import { ProfileSidebar } from './ProfileSidebar';
import { ProfileTabs } from './ProfileTabs';

interface PortfolioLayoutProps {
  children: React.ReactNode;
  /** Use the name in the profile column as the page's h1 (Overview only). */
  nameAsHeading?: boolean;
}

export function PortfolioLayout({ children, nameAsHeading = false }: PortfolioLayoutProps) {
  return (
    <>
      <ProfileTabs />
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-8">
        <ProfileSidebar nameAsHeading={nameAsHeading} />
        <main className="min-w-0">{children}</main>
      </div>
    </>
  );
}
