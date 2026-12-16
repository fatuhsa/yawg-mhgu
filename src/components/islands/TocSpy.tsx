import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TocHeading {
  depth: number;
  slug: string;
  text: string;
}

export function TocSpy({
  headings,
  title = 'On This Page',
}: {
  headings: TocHeading[];
  title?: string;
}) {
  const [activeSlug, setActiveSlug] = React.useState(headings[0]?.slug ?? '');

  React.useEffect(() => {
    if (headings.length === 0) return;
    const els = headings
      .map((h) => document.getElementById(h.slug))
      .filter((el): el is HTMLElement => el !== null);

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSlug(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
        {title}
      </h2>
      <ul className="space-y-1.5 text-[13px] border-l pl-3">
        {headings.map((h) => {
          const isActive = activeSlug === h.slug;
          return (
            <li key={h.slug} className={h.depth === 3 ? 'pl-3' : ''}>
              <a
                href={`#${h.slug}`}
                className={cn(
                  'block leading-snug transition-colors py-0.5',
                  isActive
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {h.text}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
