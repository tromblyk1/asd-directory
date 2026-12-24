# Server HTML investigation — 2026-12-24

Investigation only. Nothing was changed, committed or deployed while producing this report.

**Recommendation:** skip static files and have a small PHP script on the host fill in each
page's HTML at request time.

Two findings may matter more than prerendering:

- **Thin pages:** 2,494 of 2,673 providers have no description, and 780 of those also have at
  most one service and no insurance. The listing Google marked Soft 404 (6693) is one of them:
  it exists, with one service tag and nothing else. Server HTML makes pages reliable to crawl,
  but it will not make a near-empty page index.
- **Possible crawler block:** a request with a Googlebot or Bingbot user agent gets a 403
  through Cloudflare, while the same request sent straight to the Hostinger server gets 200.
  This could not be tested from a non-Google address, because spoofed bots are often blocked on
  purpose. (Keith, 2026-12-24: Search Console shows only 2 pages in the 403 group and Google
  fetched a provider page on December 23, so the real Googlebot is not blocked. No Cloudflare
  change.)

## What I found

1. **Problem confirmed.** All nine page types and two made-up addresses return the same shell:
   status 200, the generic title, no description, no canonical, no structured data, empty root
   div. The shell is 3,254 bytes through Cloudflare, which appends a script to the file. A
   missing `/assets/nope.js` also returns 200 with the shell.

2. **Past prerendering work: none.** No prerender code has ever been in the repo. It was
   considered and deferred twice in August on cost
   (`Research/pseo_service_location_recon_2026-08-16.md` and
   `curation/pseo_phase1_approach_2026-08-20.md`). The September soft-404 analysis called the
   always-200 a hosting limit; that was wrong, because the host runs PHP.

3. **Hosting and routing.**
   - Cloudflare (Free) sits in front of Hostinger Business shared hosting, running LiteSpeed
     and PHP 8.2.
   - HTML is not cached by Cloudflare.
   - `.htaccess` has nine redirects, then sends anything that isn't a real file or folder to
     `index.html`.
   - The three form endpoints in `/api/` are real PHP files, so the rewrite skips them.
   - The live `robots.txt` is Cloudflare's managed version, not the repo's file.

4. **Options compared.**

| Option | How it works | Build time | Files / size | Deploy time | Current after a SQL edit? | Real 404s? |
|---|---|---|---|---|---|---|
| **PHP at request time (recommended)** | `.htaccess` sends page requests to one PHP script. It looks the row up in Supabase, fills title, description, canonical, structured data and plain content into the built `index.html`, and sets the status. | No change (~2 min) | 1 new file | No change (~22 s) | Yes, instantly | Yes, instantly |
| Static HTML from a Node script | A script reads Supabase and writes one HTML file per URL. | +1 min (estimate) | ~6,300 files, ~50 MB (estimate) | ~15 min unless changed-only upload is added | No, only after rebuild and deploy | Only for listed patterns, and only after a deploy |
| Static HTML from a headless browser | Chrome opens every URL at build time and saves the result. | 40–60 min in parallel, hours serial (estimate) | ~6,300 files, 0.4–0.9 GB (estimate) | 30+ min | No | Same as above |
| Paid prerender service | Bots get a cached snapshot, visitors get the app. | No change | None | No change | Snapshots go stale for days | Awkward |
| Move to Next or Astro on Vercel | Rebuild the site on a framework made for this. | n/a | n/a | n/a | Yes | Yes |

   - **Hostinger file limit:** not a constraint for any option. From memory the Business plan
     allows about 600,000 files (hPanel shows the exact figure), and 6,300 is about 1% of that.
   - **Why not the last three:** the headless-browser route is slow and fragile, the paid
     service is a monthly fee that doesn't fix 404s, and a framework move is a rewrite of
     40-plus pages.

5. **How a database edit reaches the page.** With PHP there is nothing to do, since it reads
   Supabase on each request. With static files, every SQL edit needs a rebuild and upload. A
   listing added by SQL would have no file until the next deploy, and a deleted listing would
   keep serving its old file.

6. **Real 404s.** The PHP script already knows whether the row exists. A missing row or unknown
   address gets a 404 status with the same shell, so visitors still see today's "Not Found"
   screen. A failed or slow Supabase lookup must return the plain shell with 200, never a 404.
   Service + city pages are checked against `cityPages.json`.

7. **What could break.**
   - **Map and filters:** no risk; React still runs exactly as now.
   - **Forms:** safe as long as the "real files are skipped" rule stays in place.
   - **Newsletter signup, analytics, Stripe:** unaffected. The Google tag is in the shell, and
     the `/thank-you` redirect stays first.
   - **Flicker:** a real risk. React would wipe the server content, show the spinner, then
     redraw. The fix is to embed the row as JSON and have the detail page use it for its first
     paint, then refetch.
   - **Duplicate head tags:** the PHP tags need the marker Helmet uses to take them over, or
     Google sees two descriptions and two canonicals.
   - **Speed:** each page request waits on one Supabase lookup, measured at 0.25–0.46 s from
     Keith's machine. If that hurts, a few minutes of caching on the server HTML fixes it
     without making visitors see old data.
   - **Second template:** PHP and React both describe each page type, so they can drift.

## Plan

1. **Test on five provider pages.** Add the PHP script and explicit `.htaccess` rules for five
   listings. Every other URL behaves as today.
2. **Check those five.** curl for the title, description, canonical, structured data and
   content. Browser at desktop and phone width for flicker. A deleted slug returns 404 and a
   simulated Supabase failure returns 200. Then Google's URL Inspection live test.
3. **All provider pages.**
4. **Schools, daycares, churches, events, posts, guides, newsletters** — one type at a time.
5. **Service + city pages**, then the 67 resource pages (these read JSON files, not the
   database).
6. **Fixed pages and the catch-all 404** for unknown addresses.
7. Watch Search Console for four to six weeks before judging.

## Undo

Remove the new `.htaccess` rules and deploy, about two and a half minutes. `index.html` is
never modified, so the site returns to exactly the previous behaviour.

## Decisions (Keith, 2026-12-24)

- PHP at request time, not static files.
- Deleted listings return 404, not 410.
- No Cloudflare change.
- The 780 thin listings are left alone for now.
