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
        isMod: g.data.isMod,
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

const BTN_CLASS: Record<string, string> = {
  X: 'ns-btn ns-btn-x',
  A: 'ns-btn ns-btn-a',
  B: 'ns-btn ns-btn-b',
  Y: 'ns-btn ns-btn-y',
  L: 'ns-btn ns-btn-shoulder',
  R: 'ns-btn ns-btn-shoulder',
  ZL: 'ns-btn ns-btn-shoulder',
  ZR: 'ns-btn ns-btn-shoulder',
  LT: 'ns-btn ns-btn-shoulder',
  R3: 'ns-btn ns-btn-shoulder',
};

function renderBtn(token: string): string {
  const cls = BTN_CLASS[token];
  return cls ? `<kbd class="${cls}">${token}</kbd>` : token;
}

function renderBtnExpr(expr: string): string {
  return expr.replace(/\b(ZR|ZL|LT|R3|[XABYRL])\b/g, (m) => renderBtn(m));
}

function transformTextSegments(html: string, fn: (text: string) => string): string {
  // Split HTML into tags and text nodes, skipping content inside <kbd>...</kbd> and <a>...</a>
  const tokens = html.split(/(<[^>]+>)/g);
  let kbdDepth = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (!t) continue;
    if (t.startsWith('<')) {
      if (/^<kbd\b/i.test(t)) kbdDepth++;
      else if (/^<\/kbd>/i.test(t)) kbdDepth = Math.max(0, kbdDepth - 1);
      continue;
    }
    if (kbdDepth === 0) {
      tokens[i] = fn(t);
    }
  }
  return tokens.join('');
}

export function annotateSwitchButtonsHtml(html: string, section: string): string {
  // Never run on builds pages where X/R/L denote armor ranks (Rathalos X, Esurient R) or skill levels (Attack Up (L))
  if (section === 'builds') return html;

  let out = html;

  // 1. Replace <code>...</code> that are pure button inputs (e.g. `R`, `X`, `R + B`, `ZR + X + A`, `Focus + R + Y`)
  out = out.replace(
    /<code>((?:(?:Focus|Hold|Back|Left|Right|Side)\s*\+\s*)?(?:ZR|ZL|LT|R3|[XABYRL])(?:\s*\+\s*(?:ZR|ZL|LT|R3|[XABYRL]))*)<\/code>/g,
    (_, expr: string) => renderBtnExpr(expr)
  );

  // 2. Replace <strong>...</strong> that are pure button combos / single buttons (e.g. **R + B**, **Hold R**, **X**, **ZR**)
  out = out.replace(
    /<strong>((?:Hold\s+)?(?:(?:Focus|Back|Left|Right|Side)\s*\+\s*)?(?:ZR|ZL|LT|R3|[XABYRL])(?:\s*\+\s*(?:ZR|ZL|LT|R3|[XABYRL]))*)<\/strong>/g,
    (_, expr: string) => renderBtnExpr(expr)
  );

  // 3. On styles pages, annotate move-list input prefixes inside <li>...</li> before the first " - " / " — " / " – "
  if (section === 'styles') {
    out = out.replace(/<li>([\s\S]*?)<\/li>/g, (full, inner: string) => {
      // Find first dash delimiter separating input from move name (or standalone short button bullet like "B - Aerial Hop")
      const dashIdx = inner.search(/\s[-–—]\s/);
      if (dashIdx === -1) return full;
      const prefix = inner.slice(0, dashIdx);
      const rest = inner.slice(dashIdx);
      // Skip non-input bullet sentences starting with "Cannot" / "Tidak bisa" / "No puedes"
      if (/^(?:<p>)?\s*(?:Cannot|Can’t|Can't|Tidak\s+bisa|Tidak\s+dapat|No\s+puedes|No\s+se\s+puede)/i.test(prefix)) {
        return full;
      }
      const newPrefix = transformTextSegments(prefix, (seg) => {
        // Plus-chained button combos (X + A, R + X + A, Back + X, Left/Right + X + A)
        let s = seg.replace(
          /\b((?:(?:Back|Left|Right|Side)\s*\+\s*)?(?:ZR|ZL|LT|R3|[XABYRL])(?:\s*\+\s*(?:ZR|ZL|LT|R3|[XABYRL]))+)\b/g,
          (m) => renderBtnExpr(m)
        );
        // Standalone button at start of move prefix or after comma / "then " / "press " / "hold "
        s = s.replace(
          /(^|,\s*|\bthen\s+|\blalu\s+|\bluego\s+|\bpress\s+|\bhold\s+|\btap\s+|\btekan\s+|\btahan\s+|\bpulsa\s+|\bpresiona\s+)(ZR|ZL|LT|R3|[XABYRL])(?=$|[\s,)]|\s+(?:with|without|dengan|tanpa|con|sin)\b)/gi,
          (_, lead: string, btn: string) => {
            if (btn !== btn.toUpperCase()) return `${lead}${btn}`;
            return `${lead}${renderBtn(btn)}`;
          }
        );
        return s;
      });
      return `<li>${newPrefix}${rest}</li>`;
    });
  }

  // 4. Across styles/overview/arts text nodes: plus-combos, comma combo chains, and explicit button-verb phrases
  out = transformTextSegments(out, (seg) => {
    // 4a. Plus-chained button combos (e.g., X + A, R + X, R + A, R + B, R + Y, R + X + A, Back + X)
    let s = seg.replace(
      /\b((?:(?:Back|Left|Right|Side)\s*\+\s*)?(?:ZR|ZL|LT|R3|[XABYRL])(?:\s*\+\s*(?:ZR|ZL|LT|R3|[XABYRL]))+)\b/g,
      (m) => renderBtnExpr(m)
    );
    // 4b. Comma combo sequences of 2+ buttons (e.g., "X, X, A", "R, R, R, R", "R, X, R, X, R, R")
    s = s.replace(
      /\b((?:ZR|ZL|[XABYR])(?:,\s*(?:ZR|ZL|[XABYR])){1,})\b/g,
      (m) => renderBtnExpr(m)
    );
    // 4c. Explicit button-action verb phrases in EN / ID / ES (e.g., "Press X", "Hold R", "Tekan dan tahan A", "Presiona X")
    s = s.replace(
      /\b(Press|Hold|Tap|Release|press|hold|tap|release|pressing|holding|tapping|releasing|Tekan|Tahan|Lepaskan|tekan|tahan|lepaskan|menekan|menahan|melepaskan|Presiona|Pulsa|Mantén|Suelta|presiona|pulsa|mantén|suelta|presionando|pulsando|manteniendo)(\s+(?:and\s+hold|dan\s+tahan|y\s+mantén|tombol|el\s+botón|botón))?(\s+)(ZR|ZL|LT|R3|[XABYRL])(?=\b(?!\s*(?:Rank|Armor|Set|Helm|Mail|Vambraces|Faulds|Greaves|Boots|Cap|Coat|Vest|Leggings|Sharpness|Phial)))/g,
      (m, verb: string, mid: string | undefined, sp: string, btn: string) =>
        `${verb}${mid ?? ''}${sp}${renderBtn(btn)}`
    );
    // 4d. "with X/A/B/Y/R" or "dengan X/A/B/Y/R" or "con X/A/B/Y/R" followed by punctuation/end (e.g., "cancel the Siege with B.", "combo dengan X,")
    s = s.replace(
      /\b(with|dengan|con)(\s+)(ZR|ZL|LT|R3|[XABYRL])(?=[.,;:!?)]|$)/g,
      (_, prep: string, sp: string, btn: string) => `${prep}${sp}${renderBtn(btn)}`
    );
    return s;
  });

  return out;
}

function formatStatChips(statStr: string): string {
  // Split comma-separated stats like "18% damage, 22 KO, 22 Exhaust" or "12% + 14% + 34% = 60% damage / 3 hits"
  const parts = statStr
    .split(/,\s*/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chips = parts.map((part) => {
    const clean = part
      .replace(/\bdamage\b/i, 'dmg')
      .replace(/\bdaño\b/i, 'dmg')
      .replace(/\bExhaust\b/i, 'EXH')
      .replace(/\bAturdimiento\b/i, 'KO')
      .replace(/\bAgotamiento\b/i, 'EXH')
      .trim();

    if (/\bKO\b/i.test(clean)) {
      return `<span class="ns-stat ns-stat-ko">${clean}</span>`;
    }
    if (/\bEXH\b/i.test(clean)) {
      return `<span class="ns-stat ns-stat-exh">${clean}</span>`;
    }
    if (/%|\bdmg\b|\bfixed\b|\bmotion\b|\bhits?\b/i.test(clean)) {
      return `<span class="ns-stat ns-stat-dmg">${clean}</span>`;
    }
    return `<span class="ns-stat">${clean}</span>`;
  });

  return `<div class="ns-move-stats">${chips.join('')}</div>`;
}

function structureStyleMovesHtml(html: string): string {
  // 1. Extract leading Hunter Art slots / SP Art sentence into a scannable meta chip bar
  let out = html.replace(
    /<p>([^<]{0,60}?(?:Hunter Art\s+slots?|slot\s+Hunter\s+Art|ranuras?\s+de\s+Hunter\s+Art)[^<]*?\([^)]*SP[^)]*\)\.?)\s*([\s\S]*?)<\/p>/i,
    (_, metaSentence: string, rest: string) => {
      const cleanMeta = metaSentence.trim().replace(/\.$/, '');
      const spMatch = cleanMeta.match(/^(.+?)\s*\(([^)]+)\)$/);
      const chips = spMatch
        ? `<span class="ns-meta-chip ns-meta-chip-primary">${spMatch[1].trim()}</span><span class="ns-meta-chip">${spMatch[2].trim()}</span>`
        : `<span class="ns-meta-chip ns-meta-chip-primary">${cleanMeta}</span>`;
      const restHtml = rest.trim() ? `<p>${rest.trim()}</p>` : '';
      return `<div class="ns-meta-bar">${chips}</div>${restHtml}`;
    }
  );

  // 2. Transform <ul> blocks containing move-list rows into structured .ns-move-list rows
  out = out.replace(/<ul>([\s\S]*?)<\/ul>/g, (fullUl, ulInner: string) => {
    const liMatches = Array.from(ulInner.matchAll(/<li>([\s\S]*?)<\/li>/g));
    if (liMatches.length === 0) return fullUl;

    let moveCount = 0;
    const renderedItems = liMatches.map((m) => {
      const raw = m[1].trim();
      const inner = raw.replace(/^<p>([\s\S]*)<\/p>$/, '$1').trim();

      // Skip restriction lines ("Cannot ...", "Tidak bisa ...", "No puedes ...") or plain art names
      if (/^(?:Cannot|Can’t|Can't|Tidak\s+bisa|Tidak\s+dapat|No\s+puedes|No\s+se\s+puede)/i.test(inner)) {
        return `<li class="ns-move-note">${inner}</li>`;
      }

      // Check if this bullet contains a Switch button chip or "Sp. Attack" / "Kick" input followed by " - "
      const hasInput =
        /<kbd class="ns-btn/.test(inner) ||
        /^(?:Sp\.\s*Attack|Tombol\s+Sp\.\s*Attack|Botón\s+Sp\.\s*Attack|Special\s+Attack)/i.test(inner);
      if (!hasInput) return `<li>${inner}</li>`;

      // Split on " - " / " — " / " – " (also handle occasional missing space before/after "-" around stats like "- 26% damage")
      const segments = inner.split(/\s+[-–—]\s+|(?<=[A-Za-z0-9)])-\s+(?=\d+%|\d+\s+fixed)/);
      if (segments.length < 2) return `<li>${inner}</li>`;

      const inputPart = segments[0].trim();
      // Check if last segment looks like numeric damage/KO/exhaust/fixed stat
      const lastSeg = segments[segments.length - 1].trim();
      const hasStats =
        segments.length >= 3 &&
        /(?:\d+%|\bKO\b|\bExhaust\b|\bdamage\b|\bdaño\b|\bfixed\b|\bhits?\b)/i.test(lastSeg) &&
        lastSeg.length < 110;

      const namePart = hasStats ? segments.slice(1, -1).join(' — ').trim() : segments.slice(1).join(' — ').trim();
      if (!namePart || namePart.length > 180) return `<li>${inner}</li>`;

      moveCount++;
      const statsHtml = hasStats ? formatStatChips(lastSeg) : '';
      return `<li class="ns-move-row"><div class="ns-move-main"><span class="ns-move-input">${inputPart}</span><span class="ns-move-name">${namePart}</span></div>${statsHtml}</li>`;
    });

    if (moveCount >= 2) {
      return `<ul class="ns-move-list">${renderedItems.join('')}</ul>`;
    }
    return fullUl;
  });

  return out;
}

export function wrapTablesHtml(html: string): string {
  return html.replace(/<table(\b[^>]*)>([\s\S]*?)<\/table>/g, '<div class="yawg-table-wrap"><table$1>$2</table></div>');
}

export function processGuideHtml(html: string, section: string): string {
  let out = annotateSwitchButtonsHtml(wrapTablesHtml(html), section);
  if (section === 'styles') {
    out = structureStyleMovesHtml(out);
  }
  return out;
}

export function splitStylesHtml(html: string): {
  introHtml: string;
  sections: StyleSection[];
} {
  const safeHtml = processGuideHtml(html, 'styles');
  const h3Regex = /<h3\s+id="([^"]+)">([\s\S]*?)<\/h3>/g;
  const matches = Array.from(safeHtml.matchAll(h3Regex));

  if (matches.length === 0) {
    return { introHtml: safeHtml, sections: [] };
  }

  const firstIdx = matches[0].index ?? 0;
  // Strip redundant leading "Controls & Style Rundown" H2 since the active "Styles" tab already declares the section
  const introHtml = safeHtml
    .slice(0, firstIdx)
    .replace(/<h2[^>]*>[\s\S]*?<\/h2>/i, '')
    .trim();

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
