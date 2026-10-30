import type { RouteKey } from "../i18n/routes";
import Home from "./Home.astro";
import Nosotros from "./Nosotros.astro";
import Contactanos from "./Contactanos.astro";
import Servicios from "./Servicios.astro";
import Servicio from "./Servicio.astro";
import Normativas from "./Normativas.astro";
import Normativa from "./Normativa.astro";
import Blog from "./Blog.astro";
import BlogPost from "./BlogPost.astro";
import Empleo from "./Empleo.astro";
import Aliados from "./Aliados.astro";
import Guias from "./Guias.astro";
import Guia from "./Guia.astro";
import ProsePage from "./ProsePage.astro";

/** Pages with a fixed URL: route key (src/i18n/routes.ts) → view, plus extra props for that view. */
export const pages = {
  home: { view: Home },
  nosotros: { view: Nosotros },
  contactanos: { view: Contactanos },
  servicios: { view: Servicios },
  normativas: { view: Normativas },
  blog: { view: Blog },
  empleo: { view: Empleo },
  aliados: { view: Aliados },
  guias: { view: Guias },
  ticket: { view: ProsePage, props: { collection: "soporte", id: "ticket" } },
  documentacion: { view: ProsePage, props: { collection: "soporte", id: "documentacion" } },
  terminos: { view: ProsePage, props: { collection: "legal", id: "terms" } },
  privacidad: { view: ProsePage, props: { collection: "legal", id: "privacy" } },
  licencia: { view: ProsePage, props: { collection: "legal", id: "license" } },
} satisfies Partial<Record<RouteKey, { view: unknown; props?: Record<string, unknown> }>>;

/** Detail pages: one per entry of `collection`, under the route base (e.g. /blog/<slug>). */
export const entryPages = {
  blog: { view: BlogPost, collection: "blog" },
  normativas: { view: Normativa, collection: "normativas" },
  guias: { view: Guia, collection: "guias" },
  servicios: { view: Servicio, collection: "servicios" },
} as const satisfies Partial<Record<RouteKey, { view: unknown; collection: string }>>;

export type PageKey = keyof typeof pages;
export type EntryPageKey = keyof typeof entryPages;
