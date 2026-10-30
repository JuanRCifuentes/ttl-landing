# landing ttl

1. bun i
2. bun run dev
3. abrir el local host
4. http://localhost:4321/
5. cambio lo que tenga que cambiar
6. le doy control s
7. luego de haber hecho los cambios abro la pestaña de git las ramitas con bolitas a la izquierda
8. le hago clic a los cambios 
9. los reviso 
10. si estan bien le doy + 
11. en mensaje s le escribo que hice
12. y commit
13. y sincronizar

<div class="flex (este sirve para distribuir) w-full (este sirve para ancho completo) bg-red-500">
    <div class="w-10 bg-black">hola</div>
    <div class="flex-1 grid grid-cols-5 gap-2 p-2 bg-primary-200 m-10 border border-secondary-500 border-10 rounded-md text-white">
      <div>yo</div>
      <div>estoy</div>
      <div>aprendiendo</div>
      <div>equis</div> 
      <div>de</div>
      <div>ja</div>
      <div>ja</div>
    </div>
    
  </div>
voy a dejar por aquí el menú dropdown en vista mobile por si en algún momento se necesita 
del header linea 144 para abajo
<!-- Mobile menu panel -->
  <div
    id="mobile-menu-panel"
    class="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-3xl p-2 hidden scale-95 opacity-0 transition-all duration-150 origin-top lg:hidden"
  >
    <div class="divide-y divide-neutral-200 dark:divide-neutral-700 rounded-lg bg-white dark:bg-neutral-800 shadow-lg ring-1 ring-neutral-900/10 dark:ring-neutral-700">
      <div class="pt-3 pb-2">
        <div class="flex items-center justify-between px-4">
          <img src="/logo_text-black.svg" alt="Textile Trace Latam" class="h-8 w-auto dark:hidden" />
          <img src="/logo_text-white.svg" alt="Textile Trace Latam" class="h-8 w-auto hidden dark:block" />
          <button
            id="menu-close-btn"
            type="button"
            class="inline-flex items-center justify-center rounded-md p-2 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-500 dark:hover:bg-neutral-700 dark:hover:text-white"
            aria-label="Close menu"
          >
            <svg class="size-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="mt-3 space-y-1 px-2">
          {allNavLinks.map((link) => (
            link.label === "Servicios" ? (
              <div>
                <button
                  id="mobile-servicios-btn"
                  type="button"
                  class:list={[
                    "flex w-full items-center justify-between rounded-md px-3 py-2 text-base font-medium",
                    isServiciosActive
                      ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                      : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-white",
                  ]}
                >
                  Servicios
                  <svg id="mobile-servicios-chevron" class="size-5 flex-none transition-transform duration-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
                  </svg>
                </button>
                <div id="mobile-servicios-sub" class="hidden mt-1 space-y-1">
                  {serviciosItems.map((item) => (
                    <a href={item.href} class="block rounded-md py-2 pr-3 pl-9 text-sm font-medium text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-white">
                      {item.name}
                    </a>
                  ))}
                  <a href="/servicios" class="block rounded-md py-2 pr-3 pl-9 text-sm font-medium text-primary-600 hover:bg-neutral-100 dark:text-primary-400 dark:hover:bg-neutral-700">
                    Ver todos
                  </a>
                </div>
              </div>
            ) : (
              <a
                href={link.href}
                class:list={[
                  "block rounded-md px-3 py-2 text-base font-medium",
                  currentPath === link.href
                    ? "bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
                    : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-700 dark:hover:text-white",
                ]}
              >
                {link.label}
              </a>
            )
          ))}
        </div>
      </div>
    </div>
  </div>
</header>

<script>
  // Mobile menu
  const openBtn = document.getElementById("menu-open-btn");
  const closeBtn = document.getElementById("menu-close-btn");
  const backdrop = document.getElementById("mobile-menu-backdrop");
  const panel = document.getElementById("mobile-menu-panel");

  function openMenu() {
    backdrop?.classList.remove("hidden");
    panel?.classList.remove("hidden");
    requestAnimationFrame(() => {
      backdrop?.classList.remove("opacity-0");
      panel?.classList.remove("scale-95", "opacity-0");
      panel?.classList.add("scale-100", "opacity-100");
    });
  }

  function closeMenu() {
    backdrop?.classList.add("opacity-0");
    panel?.classList.remove("scale-100", "opacity-100");
    panel?.classList.add("scale-95", "opacity-0");
    setTimeout(() => {
      backdrop?.classList.add("hidden");
      panel?.classList.add("hidden");
    }, 150);
  }

  openBtn?.addEventListener("click", openMenu);
  closeBtn?.addEventListener("click", closeMenu);
  backdrop?.addEventListener("click", closeMenu);

  // Desktop servicios dropdown
  const serviciosBtn = document.getElementById("servicios-btn");
  const serviciosPanel = document.getElementById("servicios-panel");

  function openDropdown() {
    serviciosPanel?.classList.remove("hidden");
    requestAnimationFrame(() => {
      serviciosPanel?.classList.remove("opacity-0", "translate-y-1");
    });
  }

  function closeDropdown() {
    serviciosPanel?.classList.add("opacity-0", "translate-y-1");
    setTimeout(() => {
      serviciosPanel?.classList.add("hidden");
    }, 200);
  }

  serviciosBtn?.addEventListener("click", () => {
    if (serviciosPanel?.classList.contains("hidden")) {
      openDropdown();
    } else {
      closeDropdown();
    }
  });

  document.addEventListener("click", (e) => {
    const dropdown = document.getElementById("servicios-dropdown");
    if (dropdown && !dropdown.contains(e.target as Node)) {
      closeDropdown();
    }
  });

  // Mobile servicios sub-menu
  const mobileServiciosBtn = document.getElementById("mobile-servicios-btn");
  const mobileServiciosSub = document.getElementById("mobile-servicios-sub");
  const mobileServiciosChevron = document.getElementById("mobile-servicios-chevron");

  mobileServiciosBtn?.addEventListener("click", () => {
    mobileServiciosSub?.classList.toggle("hidden");
    mobileServiciosChevron?.classList.toggle("rotate-180");
  });
</script>



# Astro Starter Kit: Minimal

```sh
bun create astro@latest -- --template minimal
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
├── src/
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `bun install`             | Installs dependencies                            |
| `bun dev`             | Starts local dev server at `localhost:4321`      |
| `bun build`           | Build your production site to `./dist/`          |
| `bun preview`         | Preview your build locally, before deploying     |
| `bun astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `bun astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).