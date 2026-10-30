# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing/landing site for Textile Trace Latam (traceability and digital product passports for the LATAM textile industry). Static Astro 5 site styled with Tailwind CSS v4. Spanish is the default language (no URL prefix: `/nosotros`); English, French and Portuguese live under `/en`, `/fr`, `/pt` with translated slugs (`/en/about`, `/fr/a-propos`, `/pt/sobre`). See "Internationalization" below.

## Commands

The package manager is Bun (`bun.lock`).

- `bun i`: install dependencies
- `bun run dev`: dev server at http://localhost:4321
- `bun run build`: static build to `./dist/`
- `bun run preview`: serve the built site

There is no test suite or linter configured. `bun run build` is the main check: it validates every content file (translations included) against its Zod schema, so run it after content or schema changes.

Deployment: `wrangler.jsonc` serves `./dist` as static assets on Cloudflare, with `404-page` not-found handling (see `src/pages/404.astro`). `site` is set to `https://textiletracelatam.com` in `astro.config.mjs`, and `Layout.astro` uses it to build canonical, hreflang and OG URLs.

## Architecture

**Content is separated from markup.** Nearly all copy, links, image URLs and button colors live in Markdown frontmatter under the top-level `content/` directory (not `src/content/`). Each file is registered as an Astro content collection in `src/content.config.ts` with a `glob` loader and a Zod schema. To change text on the site, edit the `.md` file. To add a field, update the schema in `content.config.ts` and the component that reads it.

Two kinds of collections:
- **Singleton section collections** (`homeHero`, `homeCta`, `nosotrosMission`, `aliadosForm`, …), each pointing at a single file such as `content/home/cta.md` (the pattern is wrapped in `localized()` so translations are picked up too). The entry id is the filename without `.md`. Note that the `/aliados` page's singletons live in `content/aliados-page/`, while `content/aliados/` holds the partner list.
- **List collections** (`blog`, `servicios`, `normativas`, `guias`, `team`, `aliados`, `socials`, `values`, `legal`, `soporte`, `contactanosCards`), usually sorted by an `order` frontmatter field. `blog`, `servicios`, `normativas` and `guias` also get one detail page per entry, which renders the Markdown body inside a Tailwind `prose` container.

**Routing: one router, views per page.** `src/pages/[...path].astro` generates every page in every language. `src/views/index.ts` lists the fixed pages (route key → view) and the detail-page collections. The page bodies are in `src/views/*.astro`, and each gets an `alternates` prop that it passes to `Layout`. Only `404.astro`, `ig.astro` and `linkedin.astro` remain as regular files in `src/pages/`. To add a page: add its URLs to `routes` in `src/i18n/routes.ts`, create the view, and register it in `src/views/index.ts`.

**Views compose section components.** For example, `src/views/Home.astro` is a list of `src/components/home/*Section.astro`. Components are grouped by page (`home/`, `nosotros/`, `empleo/`, `aliados/`) and take no props; each detects the language with `getLangFromUrl(Astro.url)` and fetches its own content. Every view is wrapped in `src/layouts/Layout.astro` (takes `title`, `alternates`, and optional `description`/`ogImage`; adds Header with the language picker, Footer, `<html lang>`, hreflang links, OG meta, and the Material Symbols icon font).

## Internationalization

All in `src/i18n/`:
- `config.ts`: the locales (`es` default, `en`, `fr`, `pt`), `getLangFromUrl`, and `formatDate`. Dates are formatted in UTC so frontmatter dates display as written.
- `routes.ts`: the translated URL of every page (`routes`), `localizedRoute(key, lang)`, and `localizePath(href, lang)`. `localizePath` turns a Spanish internal href (`/servicios`, or `https://textiletracelatam.com/contactanos/`) into the localized one. Components wrap every href that comes from frontmatter in it.
- `content.ts`: `getLocalizedEntry` / `getLocalizedCollection`. Always use these instead of `getEntry` / `getCollection`; they return the translation when one exists and fall back to the Spanish entry otherwise. `entryPath(routeKey, entry, lang)` builds detail-page URLs.
- `ui.ts`: dictionary for interface strings that aren't page content (nav, footer, form labels, the Servicios page copy, 404 text, regulation category and region labels). `useTranslations(lang)` returns `t(key)`. Every language must define every key (enforced by the `UiKey` type).

**Translation files** sit in a `<lang>/` subfolder next to the Spanish file and keep the same filename: `content/home/cta.md` → `content/home/en/cta.md`, `content/blog/que-es-trazabilidad.md` → `content/blog/en/que-es-trazabilidad.md`. Their entry id is `<lang>/<spanish id>`. A translation must repeat the full frontmatter (images, `order`, dates…), because it is validated against the same schema and replaces the Spanish entry rather than merging with it. When you change a non-text field in a Spanish file, change it in the translations too.
- Detail pages (blog, normativas, guías) take their translated URL slug from the optional `urlSlug` frontmatter field; without it they reuse the Spanish id.
- Regulation `category` values stay as the Spanish keys (`Ambiental`, `Laboral`, `Comercial`) in every language; they select the badge color and are translated through `category.*` in `ui.ts`.
- Hrefs in frontmatter can be written as Spanish paths (`/contactanos`) and are localized automatically. Links inside Markdown bodies, and links to detail pages with translated slugs, are not rewritten and must be written with the localized path (`/en/support/ticket`, `/en/blog/what-is-traceability`).

The 404 page is a single static `404.html` for every locale, so it swaps its text in the browser based on the URL prefix.

**Styling conventions.**
- The theme is defined in `src/styles/global.css` via Tailwind v4 `@theme`. The brand palettes are `primary` (orange), `secondary` (lime green) and `neutral` (grey), and they override Tailwind's default `green`/`blue`/`red` scales. Use these tokens, not arbitrary hex values.
- Dark mode follows `prefers-color-scheme`. Components use `dark:` variants throughout, and content often provides paired light/dark assets (`image`/`imageDark`, `phoneMockupLight`/`phoneMockupDark`, `logo`/`logoDark`).
- Button colors come from frontmatter enums (`buttonColor`: `primary | secondary | neutral`; servicios `cardColor`: `white | primary | black`). Components map them to class strings through local `Record` lookup objects (e.g. `filledStyles`, `cardStyles`), so a new enum value has to be added both to the schema and to those maps.

**Other pieces.**
- `src/config.ts`: global site constants (name, contact email, location, logo, footer links).
- `src/regions.ts`: expands region groups in `normativas` frontmatter (e.g. `EU` → ISO country codes) for the map, and returns display labels from the `region.*` keys in `ui.ts`.
- `src/pages/ig.astro` and `linkedin.astro` are meta-refresh redirects to the social profiles.
- The forms (`ContactForm.astro`, `aliados/ContactFormSection.astro`) are markup only (`action="#"`); there is no backend.
- Images are mostly external URLs (CloudFront, Supabase storage) referenced from frontmatter. `public/` holds only local static assets.
