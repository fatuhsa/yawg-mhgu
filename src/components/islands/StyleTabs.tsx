import * as React from 'react';
import { Columns2, Layers, Sparkles } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export interface StyleSection {
  id: string;
  label: string;
  title: string;
  isMod?: boolean;
  html: string;
}

interface StyleTabsProps {
  introHtml: string;
  sections: StyleSection[];
  headingLabel?: string;
  showAllLabel?: string;
  oneByOneLabel?: string;
}

export function StyleTabs({
  introHtml,
  sections,
  headingLabel = 'Choose a Style',
  showAllLabel = 'Show All',
  oneByOneLabel = 'One by One',
}: StyleTabsProps) {
  const [compareAll, setCompareAll] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState(sections[0]?.id ?? '');

  React.useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const match = sections.find((s) => s.id === hash || s.html.includes(`id="${hash}"`));
      if (match) {
        setActiveTab(match.id);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [sections]);

  if (sections.length === 0) {
    return (
      <div
        className="prose prose-neutral dark:prose-invert yawg-prose max-w-none break-words"
        dangerouslySetInnerHTML={{ __html: introHtml }}
      />
    );
  }

  return (
    <div className="space-y-3.5">
      {introHtml && (
        <div
          className="prose prose-neutral dark:prose-invert yawg-prose max-w-none break-words"
          dangerouslySetInnerHTML={{ __html: introHtml }}
        />
      )}

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {headingLabel}
        </h2>
        <Button
          variant="outline"
          size="sm"
          aria-pressed={compareAll}
          onClick={() => setCompareAll((v) => !v)}
          className={
            compareAll
              ? 'h-9 border-primary/50 bg-primary/15 text-primary hover:bg-primary/20 hover:text-primary'
              : 'h-9 text-muted-foreground hover:text-foreground'
          }
        >
          {compareAll ? (
            <>
              <Layers className="h-3.5 w-3.5" />
              <span>{oneByOneLabel}</span>
            </>
          ) : (
            <>
              <Columns2 className="h-3.5 w-3.5" />
              <span>{showAllLabel}</span>
            </>
          )}
        </Button>
      </div>

      {compareAll ? (
        <div className="grid grid-cols-1 gap-4">
          {sections.map((sec) => (
            <Card key={sec.id} id={sec.id} className="overflow-hidden border-border">
              <CardHeader className="border-b border-border bg-muted/30 px-4 py-3 sm:px-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="h-4 w-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <CardTitle className="text-base font-bold tracking-tight text-foreground">
                    {sec.title}
                  </CardTitle>
                  {sec.isMod && (
                    <Badge variant="secondary" className="gap-1 text-[11px]">
                      <Sparkles className="h-3 w-3 text-primary" />
                      Community Mod
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="px-4 py-4 sm:px-5">
                <div
                  className="prose prose-neutral dark:prose-invert yawg-prose yawg-prose-card max-w-none break-words"
                  dangerouslySetInnerHTML={{ __html: sec.html }}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Level 2 Style Switcher: Segmented Pill Bar with amber active highlight */}
          <TabsList className="w-full justify-start flex-nowrap overflow-x-auto no-scrollbar sm:flex-wrap border border-border bg-muted/60 p-1 rounded-lg">
            {sections.map((sec) => (
              <TabsTrigger
                key={sec.id}
                value={sec.id}
                className="shrink-0 min-h-[38px] sm:min-h-0 gap-1.5 rounded-md border border-transparent px-3 py-1.5 text-xs sm:text-sm font-medium text-muted-foreground transition-colors data-[state=active]:border-primary/40 data-[state=active]:bg-primary/15 data-[state=active]:text-primary data-[state=active]:font-semibold data-[state=active]:shadow-none"
              >
                {sec.isMod && <Sparkles className="h-3.5 w-3.5 text-primary" />}
                {sec.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {sections.map((sec) => (
            <TabsContent key={sec.id} value={sec.id} className="mt-3">
              <Card id={sec.id} className="overflow-hidden border-border">
                {sec.isMod && (
                  <CardHeader className="border-b border-border bg-muted/30 px-4 py-2.5 sm:px-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="gap-1 text-[11px]">
                        <Sparkles className="h-3 w-3 text-primary" />
                        Community Mod
                      </Badge>
                      <span className="text-xs font-medium text-muted-foreground">{sec.title}</span>
                    </div>
                  </CardHeader>
                )}
                <CardContent className="px-4 py-4 sm:px-6 sm:py-5">
                  <div
                    className="prose prose-neutral dark:prose-invert yawg-prose yawg-prose-card max-w-none break-words"
                    dangerouslySetInnerHTML={{ __html: sec.html }}
                  />
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      )}
    </div>
  );
}
