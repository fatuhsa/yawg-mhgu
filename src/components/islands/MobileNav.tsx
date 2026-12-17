import * as React from 'react';
import { Menu, ChevronRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export interface NavWeaponItem {
  weapon: string;
  abbr: string;
  weaponSlug: string;
  category: 'Blademaster' | 'Gunner' | 'Prowler';
  isMod?: boolean;
  overviewHref: string;
  sections: { key: string; label: string; href: string }[];
}

export interface LocaleLink {
  code: string;
  label: string;
  href: string;
  active: boolean;
}

interface MobileNavProps {
  groups: { label: string; items: NavWeaponItem[] }[];
  currentWeapon: string;
  currentSection: string;
  homeHref: string;
  creditsHref: string;
  homeLabel: string;
  creditsLabel: string;
  languageLabel: string;
  localeLinks: LocaleLink[];
}

export function MobileNav({
  groups,
  currentWeapon,
  currentSection,
  homeHref,
  creditsHref,
  homeLabel,
  creditsLabel,
  languageLabel,
  localeLinks,
}: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="lg:hidden h-11 w-11 rounded-md"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="left-0 top-0 h-full w-[84vw] max-w-xs translate-x-0 translate-y-0 rounded-none border-r p-5 overflow-y-auto">
          <DialogTitle className="mb-4 flex items-center gap-2">
            <span className="font-bold">YAWG</span>
            <Badge variant="secondary">MHGU</Badge>
          </DialogTitle>

          {/* Language Switcher inside Mobile Drawer */}
          <div className="mb-5 rounded-lg border bg-muted/40 p-2">
            <div className="flex items-center gap-1.5 px-1 pb-1.5 text-[11px] font-medium text-muted-foreground">
              <Globe className="h-3.5 w-3.5" />
              <span>{languageLabel}</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {localeLinks.map((loc) => (
                <a
                  key={loc.code}
                  href={loc.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'rounded-md py-1.5 text-center text-xs font-semibold transition-colors',
                    loc.active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background text-muted-foreground hover:text-foreground'
                  )}
                >
                  {loc.label}
                </a>
              ))}
            </div>
          </div>

          <nav className="space-y-6">
            <div className="space-y-1">
              <a
                href={homeHref}
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  currentWeapon === ''
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                {homeLabel}
              </a>
              <a
                href={creditsHref}
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  currentWeapon === 'credits'
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                {creditsLabel}
              </a>
            </div>

            {groups.map((group) => (
              <div key={group.label} className="space-y-1">
                <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </div>
                {group.items.map((w) => {
                  const expanded = w.weaponSlug === currentWeapon;
                  return (
                    <div key={w.weaponSlug}>
                      <a
                        href={w.overviewHref}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors',
                          expanded
                            ? 'bg-accent text-foreground font-semibold'
                            : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                        )}
                      >
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <ChevronRight
                            className={cn('h-3.5 w-3.5 shrink-0 transition-transform', expanded && 'rotate-90 text-primary')}
                          />
                          <span className="truncate">{w.weapon}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 shrink-0">
                          {w.isMod && (
                            <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                              Mod
                            </span>
                          )}
                          <span className="font-mono text-[11px] text-muted-foreground">{w.abbr}</span>
                        </span>
                      </a>

                      {expanded && (
                        <div className="ml-5 mt-1 space-y-1 border-l pl-3">
                          {w.sections.map((sec) => (
                            <a
                              key={sec.key}
                              href={sec.href}
                              onClick={() => setOpen(false)}
                              className={cn(
                                'block rounded-lg px-3 py-2 text-sm transition-colors',
                                currentSection === sec.key
                                  ? 'bg-primary/15 text-primary font-medium'
                                  : 'text-muted-foreground hover:text-foreground'
                              )}
                            >
                              {sec.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </nav>
        </DialogContent>
      </Dialog>
    </>
  );
}
