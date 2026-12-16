import { getCollection, type CollectionEntry } from 'astro:content';
import type { NavWeaponItem } from '@/components/islands/MobileNav';
import type { StyleSection } from '@/components/islands/StyleTabs';
import { localePath, type Locale } from '@/lib/i18n';

export type GuideEntry = CollectionEntry<'guides'>;

export async function getOrderedGuides(locale: Locale = 'en') {
  const all = await getCollection('guides', ({ data }) => data.locale === locale);
  return all.sort(
    (a, b) => a.data.weaponOrder - b.data.weaponOrder || a.data.sectionOrder - b.data.sectionOrder
  );
}

export function sectionHref(weaponSlug: string, section: string, locale: Locale = 'en') {
  const base = section === 'overview' ? `/guides/${weaponSlug}` : `/guides/${weaponSlug}/${section}`;
  return localePath(locale, base);
}

export function buildSidebarGroups(
  guides: GuideEntry[],
  locale: Locale = 'en'
): {
  label: string;
  items: NavWeaponItem[];
}[] {
  const weaponMap = new Map<string, NavWeaponItem>();

  for (const g of guides) {
    if (!weaponMap.has(g.data.weaponSlug)) {
      weaponMap.set(g.data.weaponSlug, {
        weapon: g.data.weapon,
        abbr: g.data.abbr,
        weaponSlug: g.data.weaponSlug,
        category: g.data.category,
        overviewHref: sectionHref(g.data.weaponSlug, 'overview', locale),
        sections: [],
      });
    }
    weaponMap.get(g.data.weaponSlug)!.sections.push({
      key: g.data.section,
      label: g.data.sectionLabel,
      href: sectionHref(g.data.weaponSlug, g.data.section, locale),
    });
  }

  const allWeapons = Array.from(weaponMap.values());
  return [
    { label: 'Blademaster', items: allWeapons.filter((w) => w.category === 'Blademaster') },
    { label: 'Gunner', items: allWeapons.filter((w) => w.category === 'Gunner') },
    { label: 'Prowler', items: allWeapons.filter((w) => w.category === 'Prowler') },
  ];
}

export function wrapTablesHtml(html: string): string {
  return html.replace(/<table(\b[^>]*)>([\s\S]*?)<\/table>/g, '<div class="yawg-table-wrap"><table$1>$2</table></div>');
}

export function splitStylesHtml(html: string): {
  introHtml: string;
  sections: StyleSection[];
} {
  const safeHtml = wrapTablesHtml(html);
  const h3Regex = /<h3\s+id="([^"]+)">([\s\S]*?)<\/h3>/g;
  const matches = Array.from(safeHtml.matchAll(h3Regex));

  if (matches.length === 0) {
    return { introHtml: safeHtml, sections: [] };
  }

  const firstIdx = matches[0].index ?? 0;
  const introHtml = safeHtml.slice(0, firstIdx).trim();

  const sections: StyleSection[] = matches.map((m, i) => {
    const startAfterH3 = (m.index ?? 0) + m[0].length;
    const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? safeHtml.length) : safeHtml.length;
    const rawTitle = m[2].replace(/<[^>]+>/g, '').trim();
    const isMod = /\(community mod\)/i.test(rawTitle);
    const cleanTitle = rawTitle.replace(/\s*\(Community Mod\)\s*/i, '').trim();
    const shortLabel = cleanTitle.replace(/\s+Style$/i, '').trim();
    return {
      id: m[1],
      label: shortLabel,
      title: cleanTitle,
      isMod,
      html: safeHtml.slice(startAfterH3, endIdx).trim(),
    };
  });

  return { introHtml, sections };
}
