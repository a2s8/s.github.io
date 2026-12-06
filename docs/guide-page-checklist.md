# Guide page checklist (search + AI friendly)

Use for every informative guide (`/watch/`, `/kindle/`, ...). Copy `watch/index.html` as the template, then run:

    python scripts/seo_check.py watch kindle

## Head
- `<title>`: search phrase first, 60 characters or fewer.
- Meta description: 120–160 characters, says the promise and the price or result.
- `rel="canonical"` to `https://sripathi.one/<slug>/`, and `robots` `index, follow, max-image-preview:large`.
- Open Graph and Twitter tags. Image: the YouTube thumbnail URL (never commit kid photos to the repo).
- One JSON-LD `@graph`: `Article` + `HowTo` (steps) + `VideoObject` (uploadDate, duration, embedUrl) + `FAQPage` + `BreadcrumbList`.
  FAQ text must match the visible FAQ word for word.

## Body (answer engines quote these)
- A "Short answer" box under the H1: the question and its answer in 2–4 sentences.
- "Updated <time datetime>" date.
- One H1; H2 per section; question-style headings where natural.
- Cost table, "what you need" checklist, numbered steps, tips/limits, FAQ, sources with check date.
- Only verified claims. Say what is official and what is our own test.
- Images: `alt`, `width`, `height`, `loading="lazy"`.

## Affiliate links (Amazon Associates tag `sripathi1-20`)
- Every product we show gets an Amazon link with `?tag=sripathi1-20` (or a SiteStripe amzn.to link), `rel="noreferrer sponsored"`.
- Use an exact `/dp/ASIN` link when the exact model is known; otherwise a search link (`/s?k=...&tag=sripathi1-20`).
- Add the `.affiliate-note` disclosure above the footer. Put the same disclosure in the YouTube description.

## Site files
- Add the URL to `sitemap.xml` (with `lastmod`) and a one-line summary to `llms.txt`.
- Private pages: `noindex` meta; never list them in `sitemap.xml`, `llms.txt` or `robots.txt`.

## After publishing
- Update the landing page `/a/` (YouTube + Instagram hub): "New this week" (video + guide), "Press play" (latest 4 long videos, newest first), "YouTube Shorts" (latest 4), "Pick a series" (same playlists as the channel home), "Guides and builds" tile, and "Kid comedy on Instagram" (newest 3 reels, not the pinned ones).
- Paste the page into Google's Rich Results Test and fix errors.
- Put the page link in the YouTube description (first 2 lines) and pinned comment; link the video on the page.
- Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools (one-time, needs the owner's sign-in).
