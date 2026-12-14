# Redirect map

Only URLs verified on the current WordPress site (home page links and canonical structure) are mapped. All are permanent (HTTP 308) and defined in `next.config.ts`.

| Old URL | New URL |
|---|---|
| `/index.php` (and `/index.php/`) | `/` |
| `/index.php/areas-served` (and trailing slash) | `/service-areas` |
| `/index.php/contact` (and trailing slash) | `/contact` |
| `/index.php/georgetown`, `/lakeway`, `/bee-cave` | `/service-areas/<city>` |
| `/index.php/thanksgiving`, `/index.php/contact-2` (both Thanksgiving cleaning pages) | `/services/one-time-cleaning` |
| `/index.php/2024/10/31/contact` | `/contact` |
| `/index.php/category/blog` and `/page/N` | `/blog` |

Notes
- Next.js removes a trailing slash first, so URLs ending in `/` take two permanent hops (slash removed, then the target).
- WordPress extras (`/author/...`, `/feed`, `/comments/feed`, `/xmlrpc.php`) are intentionally **not** redirected to the home page; they have no equivalent and will return 404.
- The old site had no per-service pages, so there is nothing to map for them.
- The 99 blog articles were migrated (2026-12-13) and keep their old addresses (`/index.php/YYYY/MM/DD/slug`), so they need no redirect. Content is in `src/content/blog-posts.json`, images in `public/images/blog/`.
- Not verified: other indexed URLs could exist (Search Console would show them). Check the old site's "Pages" report and add any missing mapping before DNS cutover.
- The old home page is `https://allfresh512.com/`, which stays the same.
