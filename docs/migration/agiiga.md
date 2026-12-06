# agiiga website migration

Prepared on 2026-12-06. Production cutover is pending DNS authorization.

## Routes and preserved content

- `/`: personal creator homepage with actual avatar, BeforeShorts, PodBrief, Promptfolio, and recent notes.
- `/notes`: complete existing notebook index; `/notes/<slug>` article URLs stay unchanged.
- `/app/beforeshorts/`, `/app/beforeshorts/support/`, `/app/beforeshorts/privacy/`: three complete bilingual documents from `../tokendance.github.io/App/beforescroll/`, with all seven assets. The supplied `../TokenDance/TokenDance.ai` repository is a different site.
- `/about`, `/projects`, `/rss.xml`, and existing note assets remain available.
- Former `/App/beforescroll/*` and `/app/beforescroll/*` paths on the new host redirect to the new app path via the Pages middleware.

Product name changed to BeforeShorts. Policy publisher remains TokenDance and contact remains agioracle@gmail.com. The website hosting disclosure now identifies Cloudflare Pages, with the revision date updated. App processing and subscription terms are preserved. The privacy document embeds no analytics or fonts and does not use local storage.

## Host redirects

`functions/_middleware.ts` performs permanent host redirects, retaining paths and query strings:

- `notes.agiiga.com/` → `agiiga.com/notes`
- `notes.agiiga.com/notes/<slug>` → `agiiga.com/notes/<slug>`
- Other old-host paths keep their existing paths on the new host, including RSS and assets.
- `www.agiiga.com/*` → `agiiga.com/*` if that optional domain is attached later.

The primary domain and preview domains do not redirect. Do not deploy this branch to production until the apex domain is active; otherwise the existing notes hostname will redirect to an unavailable destination.

## Deployment and DNS gate

Existing Cloudflare Pages project: `agi-notes`, connected to `agioracle/agi-notes`, production branch `main`, output `dist`, build `pnpm build`. Existing domain `notes.agiiga.com` is active. Existing production commit at inspection: `12f329a8bbc00a22ec16036fb3aa58731705cdd1`.

The apex domain is currently delegated to GoDaddy: `ns27.domaincontrol.com`, `ns28.domaincontrol.com`. Cloudflare's Pages dashboard explicitly requires transferring DNS management before binding `agiiga.com`. Automatic approval review rejected selecting the free DNS plan because the user had not specifically authorized the DNS-management change and its impact on other services. No nameservers were changed and no plan selection was completed. The account may show an incomplete domain onboarding entry.

After explicit owner approval:

1. Export and inventory all GoDaddy DNS records, including mail, verification records, subdomains, and any DNSSEC configuration.
2. Complete Cloudflare's free DNS-zone setup, import and compare all records, and get the assigned Cloudflare nameservers. Keep unrelated records intact.
3. Change the nameservers at GoDaddy, then verify authoritative DNS and existing services. If DNSSEC is enabled, handle the delegation transition without leaving a stale DS record.
4. Add `agiiga.com` to the existing Pages project's custom domains and verify HTTPS activation. Keep `notes.agiiga.com` attached so its redirects work.
5. Merge the reviewed website branch to `main`, wait for Pages deployment, then verify the primary homepage, notes, all app pages, RSS, sitemap and host redirects.
6. Only after the new app URLs return the expected pages, copy the three prepared files from `docs/migration/tokendance-redirects/` to the matching paths under `../tokendance.github.io/App/beforescroll/`. Commit and publish that old site's changes, and update its homepage BeforeScroll links to BeforeShorts at the new URL. GitHub Pages provides HTML redirects rather than configurable HTTP 301 responses; the templates preserve query strings and fragments with JavaScript and provide a meta-refresh/link fallback.
7. Verify all three old TokenDance URLs and Chinese anchors. App Store Connect URLs are outside this website change; update them separately if desired.

Do not copy the templates to the old live site before step 6.

## Validation

- `pnpm check`, `pnpm lint`, `pnpm test`, `pnpm check:contrast`, `pnpm build`.
- Existing `noteIds` test previously depended on a deleted demo article `last-week`. It now uses its own temporary Markdown fixture, so publishing or removing notes cannot break that unit check.
- Host middleware checked against root, article, feed, query strings, primary host, preview host, localhost, and www.
- Browser checks covered desktop, 390px mobile, light/dark themes, product download links, complete bilingual sections, 12 support FAQs, and zero scripts in the privacy document.
- One pre-existing broken article link referenced the absent `interview-questions` article. It now uses the existing relative Markdown-link resolver, which preserves its text and omits the link until the article exists. All rendered local links, assets and fragments are checked by migration validation.
- Build emits an existing nonfatal Satteri/MDX `use astro:head-inject` warning for bookmarks.
