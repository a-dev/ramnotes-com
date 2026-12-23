# RAMnotes

Astro site for the RAMnotes macOS app: features, article, FAQ, privacy, and support form. See `README.md` for commands and the project map.

## File names

- Use kebab-case for every file: `feature-video.astro`, `feature-video.module.css`.
- Use PascalCase for component identifiers in code: `import FeatureVideo from "./feature-video.astro"`.

## Languages

- Put interface text in `src/i18n/messages/`, not in components. Use `getI18n(Astro.currentLocale)`.
- When you change English text, change every translation too. Run `bun run check:i18n`.
- Names of app features must match the app's string catalog. See "Languages" in `README.md`.
- Write links without a language prefix. Use logical CSS properties, because Arabic is right-to-left.

## CSS Modules

These rules adapt `.agents/skills/css-modules` to Astro without React. This file wins over the skill. Do not generate a setup profile.

- Put one `name.module.css` next to each component.
- Write kebab-case class names (`.variant-ghost`). Read them as camelCase keys (`styles.variantGhost`). `vite.shared.ts` sets `localsConvention: 'camelCaseOnly'`.
- Use `class={styles.name}` for a single class. Combine two or more classes with `class:list`. Do not build class names from strings. For closed variants, use a typed lookup map with `satisfies Record<Variant, string>`, not `styles[key]`.
- Give each styled element its own class. Do not use bare descendant selectors such as `.root p`. Exceptions: injected HTML (`:global(...)`) and SVG paths that a script creates.
- After you add or rename a class, run `bun run css:generate`.
- Pass runtime values as private `--_` custom properties, through `define:vars` or a `style` object.
- Import shared styles from `src/shared/styles/` with the `#styles/*` alias.
- The layer order is `reset, base, atoms, ui`. `src/shared/styles/index.css` declares it. `src/layouts/base-layout.astro` repeats it in an inline style at the start of `<head>`, so that import order cannot change it. Keep the two the same.
  - `reset`: resets.
  - `base`: palette, semantic colors, document defaults.
  - `atoms`: shared primitives, only after project review. Empty now.
  - `ui`: page, layout, and component modules.
- Use only semantic colors in component modules. Do not use raw colors or palette variables there. Put raw values in `vars/palette.css` and roles in `vars/colors.css`. `currentcolor`, `transparent`, and system colors are allowed. Stylelint checks this.
- Compose classes in markup.
- Do not invent spacing, sizing, typography, or color scales.
