import * as React from 'react';
import { Menu, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export interface NavWeaponItem {
  weapon: string;
  abbr: string;
  weaponSlug: string;
  category: 'Blademaster' | 'Gunner' | 'Prowler';
  sections: { key: string; label: string; href: string }[];
}

interface MobileNavProps {
  groups: { label: string; items: NavWeaponItem[] }[];
  currentWeapon: string;
  currentSection: string;
}

export function MobileNav({ groups, currentWeapon, currentSection }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="lg:hidden h-9 w-9"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-4 w-4" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="left-0 top-0 h-full w-[84vw] max-w-xs translate-x-0 translate-y-0 rounded-none border-r p-5 overflow-y-auto">
          <DialogTitle className="mb-5 flex items-center gap-2">
            <span className="font-bold">YAWG</span>
            <Badge variant="secondary">MHGU</Badge>
          </DialogTitle>

          <nav className="space-y-6">
            <div className="space-y-1">
              <a
                href="/"
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  currentWeapon === ''
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                All Weapons
              </a>
              <a
                href="/credits"
                onClick={() => setOpen(false)}
                className={cn(
                  'block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  currentWeapon === 'credits'
                    ? 'bg-primary/15 text-primary'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                Credits &amp; Sources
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
                        href={`/guides/${w.weaponSlug}`}
                        onClick={() => setOpen(false)}
                        className={cn(
                          'flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors',
                          expanded
                            ? 'bg-accent text-foreground font-semibold'
                            : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                        )}
                      >
                        <span className="inline-flex items-center gap-2">
                          <ChevronRight
                            className={cn('h-3.5 w-3.5 transition-transform', expanded && 'rotate-90 text-primary')}
                          />
                          {w.weapon}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">{w.abbr}</span>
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
