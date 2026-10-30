import { defaultLang, isLang, type Lang } from "./config";

/**
 * Translated URL for every page, keyed by route name. Paths have no locale
 * prefix; `localizedRoute` adds `/en`, `/fr` or `/pt`.
 */
export const routes = {
  home: { es: "/", en: "/", fr: "/", pt: "/" },
  nosotros: { es: "/nosotros", en: "/about", fr: "/a-propos", pt: "/sobre" },
  contactanos: { es: "/contactanos", en: "/contact", fr: "/contact", pt: "/contato" },
  servicios: { es: "/servicios", en: "/services", fr: "/services", pt: "/servicos" },
  normativas: { es: "/normativas", en: "/regulations", fr: "/reglementations", pt: "/regulamentacoes" },
  blog: { es: "/blog", en: "/blog", fr: "/blog", pt: "/blog" },
  empleo: { es: "/empleo", en: "/careers", fr: "/carrieres", pt: "/carreiras" },
  aliados: { es: "/aliados", en: "/partners", fr: "/partenaires", pt: "/parceiros" },
  ticket: { es: "/soporte/ticket", en: "/support/ticket", fr: "/assistance/ticket", pt: "/suporte/ticket" },
  documentacion: { es: "/soporte/documentacion", en: "/support/documentation", fr: "/assistance/documentation", pt: "/suporte/documentacao" },
  guias: { es: "/soporte/guias", en: "/support/guides", fr: "/assistance/guides", pt: "/suporte/guias" },
  terminos: { es: "/legal/terminos", en: "/legal/terms", fr: "/legal/conditions-utilisation", pt: "/legal/termos" },
  privacidad: { es: "/legal/privacidad", en: "/legal/privacy", fr: "/legal/confidentialite", pt: "/legal/privacidade" },
  licencia: { es: "/legal/licencia", en: "/legal/license", fr: "/legal/licence", pt: "/legal/licenca" },
} satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

const SITE_ORIGIN = "https://textiletracelatam.com";

function withLangPrefix(path: string, lang: Lang): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

export function localizedRoute(key: RouteKey, lang: Lang): string {
  return withLangPrefix(routes[key][lang], lang);
}

/**
 * Translate an internal Spanish href (as written in content frontmatter, e.g.
 * `/servicios`, `/servicios/trace-origins#x` or `https://textiletracelatam.com/contactanos/`)
 * into its equivalent for `lang`. External links, anchors, `mailto:` and paths that
 * already carry a locale prefix are returned unchanged, as are paths that are not
 * pages (assets, the /ig and /linkedin redirects). For entry pages the route
 * base is translated but the slug is kept, so links to translated blog posts
 * should be written with their localized path directly.
 */
export function localizePath(href: string, lang: Lang): string {
  let path = href;
  if (path.startsWith(SITE_ORIGIN)) path = path.slice(SITE_ORIGIN.length) || "/";
  if (!path.startsWith("/")) return href;

  const suffixStart = path.search(/[?#]/);
  const suffix = suffixStart === -1 ? "" : path.slice(suffixStart);
  let pathname = suffixStart === -1 ? path : path.slice(0, suffixStart);
  pathname = pathname.replace(/\/+$/, "") || "/";

  const [, first] = pathname.split("/");
  if (isLang(first)) return pathname + suffix;

  const all = Object.values(routes);
  const exact = all.find((r) => r.es === pathname);
  if (exact) return withLangPrefix(exact[lang], lang) + suffix;

  const base = all
    .filter((r) => r.es !== "/" && pathname.startsWith(`${r.es}/`))
    .sort((a, b) => b.es.length - a.es.length)[0];
  if (base) return withLangPrefix(base[lang] + pathname.slice(base.es.length), lang) + suffix;

  // Not a page (e.g. /ig redirect, assets): leave untouched.
  return href;
}

/** Map of locale → URL of the same page, used for the language switcher and hreflang. */
export type Alternates = Record<Lang, string>;

export function routeAlternates(key: RouteKey): Alternates {
  return Object.fromEntries(
    (Object.keys(routes[key]) as Lang[]).map((lang) => [lang, localizedRoute(key, lang)]),
  ) as Alternates;
}
