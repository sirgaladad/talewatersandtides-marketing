# Tale Waters & Tides — Marketing Site

> **AI your team actually uses.** · [talewatersandtides.com](https://talewatersandtides.com)

Tale Waters and Tides, LLC is an AI implementation practice in Little Rock, Arkansas, led by [Corey Boelkens](https://talewatersandtides.com/corey/). We set AI up in the tools a business already pays for, train the team on real work, and run it with them until it sticks. The outdoor lab (Pocket Fishing Guide) stays as proof.

---

## Pages

| Path | Purpose | Primary action |
|------|---------|----------------|
| `/` | Services home: two doors (owners, marketing/ops leaders), five stages, week-by-week 90-day plan, proof, FAQ, routed contact form | Book a call |
| `/ai-implementation/` | Service page: AI setup for 5–50 person businesses; who it is for, deliverables, 90 days week by week, pricing approach, measurement, tools, FAQ | Book a call |
| `/fractional-ai-martech/` | Service page: one quarter as fractional AI and MarTech lead; deliverables, quarter plan, pricing approach, measurement, tools, FAQ | Book a call |
| `/ai-workshops/` | Service page: executive sprints, team workshops, talks, community nights; formats, pricing approach, FAQ | Request a workshop |
| `/work/pocket-fishing-guide/` | Case study with stated limits: role, what was built, result, what carries over | Open the app / see the client version |
| `/readiness/` | One-page AI readiness check: site scan, three questions, gated reading and dated plan | Get my reading |
| `/corey/` | Executive profile, career, principles, press; prints as a one-page profile | Work with Corey |
| `/lab/` | Outdoor Recreation Innovation Lab: Pocket Fishing Guide and origin story | Open PFG |
| `/news/` | News and updates: what shipped in Pocket Fishing Guide, the Friday note, the numbers with sources, asks; RSS at `/news/feed.xml` | What's new in the app |
| `/privacy/` | What the forms and scan collect | — |
| `/admin/metrics/` | Private progress dashboard for both businesses (noindex, sign-in) | — |
| `/partners/progress/` | Partner view of the dashboard by share link: trends and totals only | — |
| `/projects/`, `/prompt-play/`, `/events/`, `/first-contact/`, `/unbound/` | Existing lab, event and workshop pages (unchanged, out of the main nav) | — |

## Facts used on the site

| Fact | Value | Source |
|------|-------|--------|
| Pocket Fishing Guide coverage | 57 waters, 33 species | `pocket-fishing-guide` repo data files (validated 2026-10-07) |
| PFG data sources | USGS, NWS, USACE, AGFC (+ Open-Meteo, USNO); 20-minute refresh | `pocket-fishing-guide/docs/data-sources.yaml` |
| PFG users | 723 in the first 90 days after launch | Owner-reported from the app's analytics in the 2026-10 services rebuild (PR #78); used on `/`, `/lab/`, `/work/pocket-fishing-guide/`, `llms.txt`. Launch month and an analytics export still to be attached (#88) |
| PFG changes on `/news/` and `/lab/` | Rendered from `data/pfg-whats-new.json` | Snapshot of `pocket-fishing-guide/data/whats-new.json`, fetched from `https://www.pocketfishinguide.com/data/whats-new.json` by `news-sync.yml` |
| Numbers on `/news/` | Each carries its source and read date in `data/news.json` | Vercel Web Analytics (pfg), PFG database aggregates, read by hand or by the metrics function |
| RaftUp | 30K+ users, $1M+ raised | Previous site |
| `/neptune/` build history | Repo created 2026-02-10; 4,702 commits; 1,212 merged pull requests (by month: Feb 65, Mar 36, Apr 10, May 24, Jun 327, Jul 111, Aug 11, Sep 8, Oct 562, Nov to the 24th 58); 34 workflows; 214 what's-new entries | `pocket-fishing-guide` GitHub history and `data/whats-new.json`, read 2026-11-24 |
| `/neptune/` how AI was used | 950 of 1,212 merged pull requests came from AI agent branches (925 `claude/`, 25 `codex/`); 50 research, scoping, evaluation and plan docs in `docs/`; feedback harness: in-app feedback is stored, opened as a `user-feedback` issue, routed to Triage and assigned to Claude to scope (`web/app/api/feedback/route.ts`, `.github/workflows/triage.yml`); the agent drafting the fix as a pull request is not wired yet | `pocket-fishing-guide` GitHub search and repo, read 2026-11-24 |
| `/neptune/` outfitter spotlight | Rileys logo and guide photo (Gavin Riley) are Rileys' own, supplied by the owner for their Pocket Fishing Guide listing and Spotlight (2026-10-14 and 2026-10-16); confluence photo is Tale Waters and Tides' own. Use on this page needs Rileys' consent | `pocket-fishing-guide` `web/lib/data/partners.json` (`photoLicence`), read 2026-11-25 |
| `/neptune/` 2019 versus 2026 | 2019 boat show water taxi app: 9 months to deliver, about $100,000, four teams (offshore development, onshore design, operations, on-site support), ran 7 days at the show without a bug. 2026: first users June 7 after a February 13 start; running cost $200 to $500 a month for hosting and AI subscriptions, so under $5,000 through December 3; tools are Claude, Codex and Copilot | Founder's records, stated 2026-12-03; first user date from the app's database |
| `/neptune/` stakes and context | Arkansas outdoor recreation economy $4.957 billion in 2024, 2.6% of state GDP (U.S. Bureau of Economic Analysis). Interior ended the Recreational Boating & Fishing Foundation's outreach grant on June 10, 2025 (Outdoor Life, June 30, 2025). U.S. visitors: 63 in September, 843 for November 1 to 23 | BEA via Talk Business & Politics, March 2026; Outdoor Life; Vercel Web Analytics |
| `/neptune/` app counts | 58 waters; 598,006 condition readings; 64 Friday Read editions; 52 partner listings, 6 published; 2,954 listing views, 460 opens; 25 buddy connections and 8 clubs (demo accounts excluded; clubs are in a check with youth groups, owner 2026-12-19); 0 lifecycle sends; 29 confirmed accounts since sign-in opened 2026-06-07; 318 AGFC weekly reports (13,013 entries, 39 waters, from 2020-03-04) | PFG database aggregates, read 2026-11-24 |
| `/neptune/` U.S. visitors | Sep 63, Oct 425, Nov 1 to 23 843 | Vercel Web Analytics (pfg), `country = US`, read 2026-11-24. All-country totals are not used: October and November carry bot traffic from outside the U.S. |
| `/neptune/` partner listings | Live outside businesses: Rileys White & Buffalo Outfitter, Cranor's White River Lodge and Guide Service, Calico Rock Trout Dock, Buffalo Outdoor Center. Seen 2,566, opened 334, tapped to call, book or visit 73 (house listings excluded), 2026-10-19 to 2026-11-24 | PFG `partners` and `partner_hits`, read 2026-11-24 |
| `/neptune/` where U.S. visitors went | Water pages 394, guide and outfitter pages 283, species pages 217, club pages 62 (visitors, 2026-09-01 to 2026-11-23) | Vercel Web Analytics (pfg), `country = US`, by route |
| `/neptune/` Miami 2019 | Water taxi wait 2 hours (2018) to 45 minutes (2019); rides up 18 percent to nearly 60,000 | Marina Dock Age, 2019-03-04; Boating Industry, 2018-11-06 |
| `/neptune/` fishing participation | 57 million anglers in 2025, down from 57.9 million in 2024; a record 19 million left. Take Me Fishing shut down after the grant ended | ASA 2026 Special Report on Fishing press release (2025 data); Outdoor Life |
| Social | LinkedIn `/in/boelkens`, TikTok `@coreytheideaguy`, Facebook `talewatersandtides`, GitHub `sirgaladad` | Owner-confirmed |
| Booking link | `https://calendar.app.google/MmHqpVo9QuN93jYt8` (Google Calendar appointment page), used by every "Book a call" button | Owner-provided |
| Analytics | Google Tag Manager container `GTM-TZVTR5TG` on every indexable page; the GA4 property lives inside the container (expected `G-929WWD4EZ4`, confirm in GA4 admin) | Commits `5cb2786`, `17a1348`; owner to confirm the property |

Change a fact in one place, then search the repo for the old value: it also appears in JSON-LD, `llms.txt`, and the FAQ.

---

## Analytics

Every indexable page carries the official Google Tag Manager snippet in `<head>` and the `<noscript>` iframe right after `<body>`, container `GTM-TZVTR5TG`. The site never loads `gtag.js` directly; `scripts/check-site.mjs` fails if a page does, if a page passes a `GTM-` ID to `gtag('config')`, or if an indexable page has no snippet. `noindex` and redirect pages are exempt.

The site's event calls are `gtag('event', name, params)` (in `assets/js/site.js` and page scripts). A small shim in the head turns each into a `dataLayer.push({ event: name, ...params })`, resetting the previous event's parameters first so values do not leak between events. Other commands (`consent`, `set`) pass through unchanged.

The container must hold, for events to reach GA4:

| Tag or trigger | Setting |
|----------------|---------|
| Google tag (GA4) | The reporting property's measurement ID; fires on Initialization |
| GA4 Event tag | Event name `{{Event}}`; one Data Layer Variable and parameter mapping per key the site emits (full list below) |
| Custom Event trigger for that tag | Event name matches regex `^(?!gtm\.).+` |

Every parameter key the site's events emit, so none is dropped by the mapping. Add a row here and a Data Layer Variable in the container whenever a new key is introduced.

| Key | Emitted by |
|-----|------------|
| `event_category`, `event_label` | every `click` and `section_view`; kit, bingo and First Contact events |
| `link_url` | `click` events on `[data-ga]` links |
| `value` | bingo marks, wins, shuffles, shares and resets; First Contact feedback |
| `form`, `looking_for`, `stage` | `generate_lead` from the contact form (`form`, `looking_for`) and the readiness check (`form`, `stage`) |
| `source` | `readiness_scan` |
| `plan` | `plan_toggle` on the home engagement tabs |
| `item_id` | Prompt Play kit filters, copies and favourites |
| `experience`, `tool`, `title` | First Contact `onboard`, `prompt_logged`, `spec_copy` |

Verify after any change: Tag Assistant preview on `/`, `/readiness/` and `/projects/quest/` shows the Google tag and one GA4 event per click; GA4 Realtime shows `page_view` and `click` with `event_label`.

---

## Lead intake

Both forms post to the Supabase Edge Function `intake` (project `feldynpqhzvstpssztra`). Leads land in the `leads` table, which has no public access. See [`supabase/functions/intake/README.md`](supabase/functions/intake/README.md) for routes, limits, secrets and the site-scan design.

## Development

No build step. Serve the repo root so absolute paths resolve:

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

`localhost:8080` is in the intake function's default CORS allowlist, so forms work locally.

## Quality gates

| Check | Command | CI |
|-------|---------|----|
| HTML lint | `npx htmlhint@1 "**/*.html" --ignore "design/**"` | `html-lint.yml` |
| SEO + links: titles, descriptions, canonicals, one h1, JSON-LD, alt text, internal links and anchors; analytics snippet on every indexable page; every indexable page in the sitemap; Organization `sameAs` allowlist; date-gated event badges | `node scripts/check-site.mjs` | `html-lint.yml` |
| News page, feed and lab block match `data/` (and the copy rules: no exclamation marks, no stock phrases, no placeholders) | `node scripts/build-news.mjs --check` | `html-lint.yml` |
| Intake function: lint, type-check, unit tests | `deno lint && deno check index.ts && deno test --no-check=remote --allow-env intake_test.ts` (in `supabase/functions/intake`) | `intake-function.yml` |
| Metrics function: lint, type-check, unit tests, sample freshness | `deno lint && deno check index.ts fixture.ts && deno test --no-check=remote --allow-env metrics_test.ts` (in `supabase/functions/metrics`) | `metrics-function.yml` |

Add a new top-level page to `sitemap.xml`, and it is checked automatically.

---

## Repository structure

```
talewatersandtides-marketing/
├── index.html                 # Services home
├── readiness/index.html       # AI readiness check (intake)
├── corey/index.html           # Executive profile
├── lab/index.html             # Outdoor Recreation Innovation Lab
├── news/                      # News and updates page + RSS feed, rendered by scripts/build-news.mjs
├── data/
│   ├── news.json              # Issues (Friday note, observations, asks), metrics with sources
│   └── pfg-whats-new.json     # Snapshot of pocket-fishing-guide/data/whats-new.json
├── privacy/index.html         # Privacy notice
├── assets/
│   ├── css/site.css           # Design tokens and components (Tide Chart direction)
│   ├── js/site.js             # Nav, GA events, UTM capture, intake client, contact form
│   ├── js/home.js             # 90-day plan tabs and kickoff dates
│   └── js/readiness.js        # Readiness check logic and scoring
├── supabase/
│   ├── functions/intake/      # Lead intake + site scan Edge Function
│   ├── functions/metrics/     # Progress dashboard data (aggregates only)
│   └── migrations/            # Database migrations (applied via Supabase)
├── scripts/
│   ├── check-site.mjs         # SEO and link checks
│   ├── build-news.mjs         # Renders news/ and the lab block from data/; --check in CI
│   └── gen-md.mjs             # Prompt Play kit Markdown mirror
├── sitemap.xml, robots.txt, llms.txt, CNAME
└── .github/workflows/         # Pages deploy, HTML lint + site checks, intake tests, triage, Friday news sync
```

## Deployment

GitHub Pages deploys on every push to `main` (`static.yml`). The intake function is deployed separately (see its README).

## Contact

[corey@talewatersandtides.com](mailto:corey@talewatersandtides.com) · [LinkedIn](https://www.linkedin.com/in/boelkens/)
