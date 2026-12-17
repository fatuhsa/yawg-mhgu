import * as React from 'react';
import { Search, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface SearchEntry {
  id: string;
  weapon: string;
  abbr: string;
  weaponSlug: string;
  category: 'Blademaster' | 'Gunner' | 'Prowler';
  isMod?: boolean;
  section: string;
  sectionLabel: string;
  href: string;
  headings: string[];
  snippet: string;
}

export interface SearchLabels {
  placeholder: string;
  shortLabel: string;
  emptyPrefix: string;
  hintDesktop: string;
  quickJump: string;
}

export function SearchModal({
  items,
  labels,
}: {
  items: SearchEntry[];
  labels: SearchLabels;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [activeIdx, setActiveIdx] = React.useState(0);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (
        e.key === '/' &&
        !open &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName || '')
      ) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpenEvent = () => setOpen(true);
    if ((window as unknown as { __yawgOpenSearchPending?: boolean }).__yawgOpenSearchPending) {
      (window as unknown as { __yawgOpenSearchPending?: boolean }).__yawgOpenSearchPending = false;
      setOpen(true);
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('yawg:open-search', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('yawg:open-search', onOpenEvent);
    };
  }, [open]);

  const results = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 12);
    return items
      .filter((item) => {
        const hay = [
          item.weapon,
          item.abbr,
          item.category,
          item.sectionLabel,
          ...item.headings,
          item.snippet,
        ]
          .join(' ')
          .toLowerCase();
        return q.split(/\s+/).every((tok) => hay.includes(tok));
      })
      .slice(0, 14);
  }, [items, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  const navigate = (href: string) => {
    setOpen(false);
    window.location.href = href;
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      navigate(results[activeIdx].href);
    }
  };

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label={labels.shortLabel}
        className="h-11 w-11 sm:h-9 sm:w-48 md:w-52 sm:px-3 justify-center sm:justify-between rounded-md text-muted-foreground font-normal"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <Search className="h-4 w-4 sm:h-3.5 sm:w-3.5 shrink-0" />
          <span className="hidden sm:inline truncate text-xs">{labels.shortLabel}</span>
        </span>
        <kbd className="pointer-events-none hidden lg:inline-flex h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          ⌘K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="w-[calc(100vw-1.5rem)] max-w-xl top-4 translate-y-0 sm:top-1/2 sm:-translate-y-1/2 overflow-hidden"
          hideClose
        >
          <DialogTitle className="sr-only">{labels.shortLabel}</DialogTitle>
          <div className="flex items-center border-b px-3">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground mr-2" />
            <Input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={labels.placeholder}
              className="border-0 shadow-none focus-visible:ring-0 h-12 px-0 text-base sm:text-sm"
            />
          </div>

          <div className="max-h-[65vh] sm:max-h-96 overflow-y-auto p-2 space-y-1">
            {results.length === 0 ? (
              <div className="py-10 text-center text-sm text-muted-foreground">
                {labels.emptyPrefix} "{query}".
              </div>
            ) : (
              results.map((item, idx) => {
                const catVariant =
                  item.category === 'Blademaster'
                    ? 'blademaster'
                    : item.category === 'Gunner'
                      ? 'gunner'
                      : 'prowler';
                const matchedHeading = query.trim()
                  ? item.headings.find((h) => h.toLowerCase().includes(query.trim().toLowerCase()))
                  : null;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    className={cn(
                      'flex items-center justify-between gap-3 rounded-lg px-3 py-3 sm:py-2.5 text-sm transition-colors',
                      idx === activeIdx ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/60'
                    )}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 sm:h-3.5 sm:w-3.5 shrink-0 text-primary" />
                        <span className="font-medium truncate">
                          {item.weapon} — {item.sectionLabel}
                        </span>
                        <Badge variant={catVariant} className="text-[10px] px-1.5 py-0">
                          {item.abbr}
                        </Badge>
                        {item.isMod && (
                          <Badge variant="secondary" className="gap-0.5 text-[10px] px-1.5 py-0">
                            <Sparkles className="h-2.5 w-2.5 text-primary" />
                            Mod
                          </Badge>
                        )}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground pl-6 sm:pl-5">
                        {matchedHeading ? matchedHeading : item.snippet}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 sm:h-3.5 sm:w-3.5 shrink-0 text-muted-foreground" />
                  </a>
                );
              })
            )}
          </div>
          <div className="hidden sm:flex items-center justify-between border-t bg-muted/40 px-3 py-2 text-[11px] text-muted-foreground">
            <span>{labels.hintDesktop}</span>
            <span>{labels.quickJump}</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
