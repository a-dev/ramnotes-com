# RAMnotes website

The static Astro site for the RAMnotes macOS app, at https://ramnotes.com. Cloudflare Workers serves the files. A small Worker picks HTML or Markdown for each page. There is no web font, no UI framework, and no cookie. The site follows the system light or dark theme.

## Commands

Use Bun and Node 22.22 or later. Run `bun install` first.

| Command                       | What it does                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------ |
| `bun run dev -- --background` | Starts the dev server in the background. Use `bunx astro dev status`, `stop`, or `logs` to control it. |
| `bun run check`               | Runs all checks: oxlint, Stylelint, Oxfmt, Astro types, translations, and text contrast.               |
| `bun run check:i18n`          | Compares the translations with the English source.                                                     |
| `bun run css:generate`        | Generates the CSS Module class declarations.                                                           |
| `bun run format`              | Formats the source files.                                                                              |
| `bun run build`               | Builds a preview into `dist/`.                                                                         |
| `bun run preview`             | Builds and serves the site through Wrangler.                                                           |
| `bun run deploy`              | Builds for production and deploys.                                                                     |
| `bun run qa:env`              | Checks the production and preview build output.                                                        |
| `bun run test:e2e`            | Runs Playwright tests against the built site on Wrangler (port 8787).                                  |

Run `bun run check` before each commit. No pre-commit hook runs it for you.

`bun run check` first generates the CSS Module class declarations that the type check reads. To update them for your editor after a class change, run `bun run css:generate`.

## Where things are

| Path                    | Contents                                                                                   |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `src/pages/`            | Routes only. `[...locale]` serves every language.                                          |
| `src/i18n/`             | Languages, interface text, and link helpers. See [Languages](#languages).                  |
| `src/features/home/`    | Home page body: word notes, note tour, note list, FAQ.                                     |
| `src/features/support/` | Support page body and support form.                                                        |
| `src/features/article/` | Article page body for help and articles.                                                   |
| `src/shared/ui/`        | Components that more than one page uses, plus the header and footer.                       |
| `src/shared/lib/`       | Client helpers shared by features: menus, callouts, arrow hover.                           |
| `src/shared/tones.ts`   | Note tint names and order, as in the app menu.                                             |
| `src/layouts/`          | The base layout and the Markdown page layout.                                              |
| `src/content/pages/`    | Help and privacy, in Markdown, one folder for each language.                               |
| `src/content/articles/` | Articles, in Markdown, one folder for each language.                                       |
| `src/shared/styles/`    | Global styles and CSS variables in `vars/`.                                                |
| `src/site.config.ts`    | Domain, support email, publisher, download links, and public service keys.                 |
| `src/lib/env.ts`        | Decides if a build is production or preview.                                               |
| `scripts/`              | Contrast and build environment checks, and the Markdown build integration.                 |
| `worker/`               | The Worker: Markdown content negotiation and AI traffic logs.                              |
| `docs/design/`          | [Brand assets](docs/design/brand-assets.md) and [screenshots](docs/design/screenshots.md). |

Do not put components with a CSS Module in `src/pages/`. Their generated declaration files become routes.

## Styles

`AGENTS.md` has the CSS Modules rules. Each component has its own `.module.css` file next to it.

The tone colors and alphas in `src/shared/styles/vars/colors.css` match the app. If a contrast check fails, change the text color, not the tone alpha.

## Languages

English has no URL prefix. Every other language has one: `/es`, `/ar`, `/pt`, `/ja`, `/de`, `/zh-hans`, `/fr`. The footer has a language menu that opens the same page in another language.

`src/i18n/locales.ts` is the list of languages. The key of each entry is the URL segment, the content folder, and the `hreflang` value.

- **Interface text.** `src/i18n/messages/en.ts` is the source. TypeScript reports a key that a translation does not have.
- **Pages and articles.** `src/content/pages/<locale>/` and `src/content/articles/<locale>/` have the same files as `en/`.
- **Footnote labels.** `src/i18n/footnotes.ts`.

Write links without a language prefix, for example `/help`. The build adds the prefix. Links in components use `href()` from `getI18n(Astro.currentLocale)`.

To change text, change the English source first, then each translation. `bun run check:i18n` finds missing files, text that is still in English, and changed links, tags, code, tables, and shortcuts. To also compare feature names with the app, give it the string catalog of the app:

```sh
bun run check:i18n --catalog ../ramnotes/ramnotes/App/Localizable.xcstrings
```

The default shortcuts use physical keys, so some keyboards show a different character. For example, `⌃\` is `⌃#` on a German keyboard. `scripts/check-translations.ts` has the list.

To add a language, add it to `locales.ts`, `messages/`, `index.ts`, `footnotes.ts`, and the two content folders.

Arabic pages are right-to-left. Use logical CSS properties, such as `margin-inline-start`, not `margin-left`.

## Content

The privacy page uses `{{publisherName}}` and `{{contactEmail}}`. A remark plugin replaces them with values from `site.config.ts`.

An article has two dates: `published`, which never changes, and `updated`. Change `updated` only when the text changes in a way that matters to readers. The sitemap and the structured data use these dates.

Each article needs a social image at `public/og/<slug>.jpg`, 1200×630. All translations use the same image, so do not put a headline on it. Other pages use `public/og.jpg` and `public/twitter.jpg`.

A page or article with `draft: true` shows a notice, gets `noindex`, and is not in the sitemap. The sitemap also leaves out `/support/thanks` and `/404`.

## Markdown for AI agents

`scripts/markdown-pages.mjs` runs after the build. It converts `<main>` of every page that has `<link rel="alternate" type="text/markdown">` into a `.md` file next to the HTML, for example `/help.md` and `/index.md`. It also writes `llms.txt`, with one section for each translation, and appends `Link` headers between the two versions to `dist/_headers`. Pages with `noindex` get no Markdown version.

In `astro dev`, the same code serves `/llms.txt` and the `.md` pages on request. It finds the pages by following links from the home page. Content negotiation by `Accept` needs the Worker, so test it with `bun run preview`.

Mark visual-only parts of a page with `data-markdown-skip` to leave them out of the Markdown, for example the demo window chrome on the home page.

`worker/index.ts` serves `/path.md` as `text/markdown`. For `/path`, it compares the q-values in `Accept`: Markdown when the client prefers `text/markdown`, or names it with the same weight as HTML; HTML otherwise; `406` when it accepts neither. A Markdown request for a missing page gets a Markdown `404` that links to `/llms.txt`. Negotiated responses have `Vary: Accept` and `Cache-Control: private, no-store`. `/_astro/*`, `/badges/*`, and `/updates/*` skip the Worker.

`robots.txt` allows all crawlers and sends `Content-Signal: search=yes, ai-input=yes`. It does not set `ai-train`.

### AI traffic logs

The Worker writes one JSON line per request to Workers Logs: path, status, `format` (`html`, `markdown`, `asset`, or `not-acceptable`), raw `Accept` and `User-Agent`, referrer host, and, for known AI bots, `agent` and `agentRole` (`crawler`, `indexer`, or `fetcher`). Query them in the Cloudflare dashboard under Workers → ramnotes-com → Logs, or run `bunx wrangler tail`. Cloudflare Web Analytics cannot see AI clients, because they do not run JavaScript.

New AI user agents appear often, so do not rely on `agent` alone. To find them, filter out browsers, search crawlers, and scanners, then look at what remains that fetched `.md` or `llms.txt`. Also read the Markdown `404` lines, which show the URLs that agents guess.

## Production and preview builds

`src/lib/env.ts` uses these rules:

1. If `SITE_ENV` is set, the build is production only when it is `production`.
2. If `SITE_ENV` is not set, the build is production only when `WORKERS_CI_BRANCH` is `main`.
3. All other builds are previews. A plain `bun run build` is a preview.

A production build allows crawling in `robots.txt`, lists the sitemap, and adds the Cloudflare Web Analytics beacon. A preview build has `Disallow: /` and `noindex`, and has no analytics.

## Deployment

GitHub Actions validates pushes and pull requests, and runs the Playwright tests in a separate job. Both jobs must pass before a deploy. A push to `main` deploys the validated build to Cloudflare using the `production` environment.

Deployment requires the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` GitHub Actions secrets. Keep their values out of the repository.

Cloudflare Workers Builds can also provide branch previews when connected to the repository. Its build environment supplies `WORKERS_CI_BRANCH`.

`wrangler.jsonc` serves HTML without a trailing slash, uses the custom 404 page, runs the Worker in `worker/` first, and turns on Workers Logs. `public/_headers` sets the security headers and long caching for `/_astro/*`; the build appends the Markdown `Link` headers.

`public/_redirects` has the redirects for old URLs. The dev server ignores this file, so test it with `bun run preview`.

A Cloudflare Redirect Rule sends `www.ramnotes.com` to `ramnotes.com` with a 301 status.

## Support form

The form sends to Web3Forms. The access key in `site.config.ts` is public. If you remove the key, the form cannot send.

Without JavaScript, the form posts and then goes to `/support/thanks`. With JavaScript, the form sends with `fetch` and shows the result on the page. The form keeps the typed text after each result.

## Configuration

`src/site.config.ts` contains the publisher name, contact email, download URLs, and public Web3Forms and analytics identifiers. An empty `appStoreUrl` displays "Coming soon".

Local environment files and Cloudflare state are ignored by Git. Use `.env.example` or `.dev.vars.example` for examples without credentials.

## Maintenance

`bunx wrangler deploy --config maintenance/wrangler.jsonc` replaces the site with the maintenance Worker. Run `bun run deploy` from the repository root to restore the site.

## Editors

`.vscode/` and `.zed/` have editor settings. See [.zed/README.md](.zed/README.md) for Zed.
