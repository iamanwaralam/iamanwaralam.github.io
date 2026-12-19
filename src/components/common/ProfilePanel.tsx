import { cn } from '@/lib/utils';

interface ProfilePanelProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  as?: 'section' | 'article';
  /** Render the title as the page's main heading (h1) instead of h2. */
  pageHeading?: boolean;
}

export function ProfilePanel({ title, as = 'section', pageHeading = false, className, children, ...props }: ProfilePanelProps) {
  const Component = as;
  const Heading = pageHeading ? 'h1' : 'h2';
  return (
    <Component className={cn('overflow-hidden rounded-md border border-border bg-card', className)} {...props}>
      {title && <Heading className="border-b border-border px-4 py-3 font-display text-sm font-semibold">{title}</Heading>}
      {children}
    </Component>
  );
}
