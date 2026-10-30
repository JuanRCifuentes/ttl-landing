import { getCollection, getEntry, type CollectionEntry, type CollectionKey } from "astro:content";
import { defaultLang, translatedLocales, type Lang } from "./config";
import { localizedRoute, type RouteKey } from "./routes";

/*
 * Translations live in a `<lang>/` subfolder next to the Spanish file they
 * translate, with the same filename (content/home/cta.md → content/home/en/cta.md).
 * Their entry id is therefore `<lang>/<spanish id>`. When a translation is
 * missing, the Spanish entry is used.
 */

function isTranslationId(id: string): boolean {
  return (translatedLocales as readonly string[]).includes(id.split("/")[0]);
}

/** Id of the Spanish original an entry belongs to (`en/que-es-trazabilidad` → `que-es-trazabilidad`). */
export function baseId(entry: { id: string }): string {
  return isTranslationId(entry.id) ? entry.id.slice(entry.id.indexOf("/") + 1) : entry.id;
}

/** URL slug of a detail-page entry: the optional `urlSlug` frontmatter field, else the Spanish id. */
export function entrySlug(entry: { id: string; data: object }): string {
  const { urlSlug } = entry.data as { urlSlug?: string };
  return urlSlug ?? baseId(entry);
}

/** Localized URL of a detail page, e.g. entryPath("blog", post, "en") → /en/blog/what-is-traceability. */
export function entryPath(route: RouteKey, entry: { id: string; data: object }, lang: Lang): string {
  return `${localizedRoute(route, lang)}/${entrySlug(entry)}`;
}

export async function getLocalizedEntry<C extends CollectionKey>(
  collection: C,
  id: string,
  lang: Lang,
): Promise<CollectionEntry<C>> {
  if (lang !== defaultLang) {
    const translated = await getEntry(collection, `${lang}/${id}`);
    if (translated) return translated as CollectionEntry<C>;
  }
  const entry = await getEntry(collection, id);
  if (!entry) throw new Error(`Missing content entry "${id}" in collection "${collection}"`);
  return entry as CollectionEntry<C>;
}

/** Every Spanish entry of a collection, each swapped for its `lang` translation when one exists. */
export async function getLocalizedCollection<C extends CollectionKey>(
  collection: C,
  lang: Lang,
): Promise<CollectionEntry<C>[]> {
  const all = (await getCollection(collection)) as CollectionEntry<C>[];
  const originals = all.filter((e) => !isTranslationId(e.id));
  if (lang === defaultLang) return originals;
  const byId = new Map(all.map((e) => [e.id, e]));
  return originals.map((e) => byId.get(`${lang}/${e.id}`) ?? e);
}
