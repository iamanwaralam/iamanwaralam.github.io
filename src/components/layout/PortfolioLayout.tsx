import { ProfileSidebar } from './ProfileSidebar';
import { ProfileTabs } from './ProfileTabs';

export function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProfileTabs />
      <div className="mx-auto grid w-full max-w-[1280px] gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:py-8">
        <ProfileSidebar />
        <main className="min-w-0">{children}</main>
      </div>
    </>
  );
}
