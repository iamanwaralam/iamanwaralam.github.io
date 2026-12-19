import { cn } from '@/lib/utils';

interface ProfilePanelProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  as?: 'section' | 'article';
}

export function ProfilePanel({ title, as = 'section', className, children, ...props }: ProfilePanelProps) {
  const Component = as;
  return (
    <Component className={cn('overflow-hidden rounded-md border border-border bg-card', className)} {...props}>
      {title && <h2 className="border-b border-border px-4 py-3 font-display text-sm font-semibold">{title}</h2>}
      {children}
    </Component>
  );
}
