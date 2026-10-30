import type { Lang } from "./i18n/config";
import { ui, type UiKey } from "./i18n/ui";

/** Region groups that expand to multiple ISO 3166-1 alpha-2 codes. */
const regionGroups: Record<string, string[]> = {
  EU: [
    "at", "be", "bg", "hr", "cy", "cz", "dk", "ee", "fi", "fr",
    "de", "gr", "hu", "ie", "it", "lv", "lt", "lu", "mt", "nl",
    "pl", "pt", "ro", "sk", "si", "es", "se",
  ],
};

/**
 * Resolve an array of region identifiers (which may include group names
 * like "EU") into a flat array of lowercase ISO country codes.
 */
export function resolveRegions(regions: string[]): string[] {
  return regions.flatMap((r) => {
    const upper = r.toUpperCase();
    return regionGroups[upper] ?? [r.toLowerCase()];
  });
}

/**
 * Return human-readable labels for the raw region array from frontmatter.
 * Groups like "EU" stay as one label rather than expanding to 27 countries.
 * Labels come from the `region.<CODE>` keys in src/i18n/ui.ts.
 */
export function regionDisplayLabels(regions: string[], lang: Lang): string[] {
  return regions.map((r) => {
    const code = r.toUpperCase();
    return ui[lang][`region.${code}` as UiKey] ?? code;
  });
}
