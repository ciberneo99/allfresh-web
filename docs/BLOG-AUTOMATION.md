# Monthly blog article

A scheduled Claude task writes one draft per month. **Nothing is published until the owner merges the pull request.**

## Instructions for the monthly run
1. Start from an up to date `main`. If a `blog/*` pull request is still open, stop and say so instead of writing another.
2. Read the titles in `src/content/blog-posts.json` and `src/content/blog-new.json`. Pick a topic that is not already covered, useful to a home or business customer in the Austin area and suited to the coming month.
3. Write it in **English**, in the style of the existing articles: 1,100 to 1,400 words, an introduction, several `h2` sections (with `h3` where useful), short paragraphs, practical lists, and a short closing that invites the reader to text or call for an estimate.
4. Facts about the business come only from `src/config/site.ts`, `src/content/services.ts` and `src/content/faq.ts`. No prices, no insurance/licence/certification claims, no invented reviews, customers, statistics or experience. General cleaning safety advice must be correct (for example, never mix bleach with ammonia or acids).
5. Add one object at the start of `src/content/blog-new.json`:
   `slug`, `title` (under 60 characters), `excerpt` (under 160), `date`, `modified` (today, YYYY-MM-DD), `image` (`src`, `width`, `height`, `alt`), `html`.
6. Image: reuse a file from `public/images/photos/` (sizes and alt text in `src/content/photos.ts`) that fits the topic, preferably one not used by another new article. Never download images.
7. Allowed tags: `p h2 h3 ul ol li strong em br`, and `a` with an internal address only, without any other attribute. Link to one or two relevant pages under `/services`.
8. Run `npm ci` and `npm run build`. The build runs `scripts/check-blog.mjs`; fix whatever it reports. Do not edit that script or any other file.
9. Commit on branch `blog/YYYY-MM`, push it, and open a pull request against `main`. Write the description **in Spanish**: title, a summary of the article, any statement the owner should double-check, and "Para publicar: botón Merge".

## For the owner
- Review the pull request on GitHub.
- **Merge** publishes it to Hostinger (see `.github/workflows/hostinger.yml`). **Close** discards it.
