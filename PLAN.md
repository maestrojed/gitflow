# gitflow.com — Plan

_Last updated: 2026-11-28_

## 1. The opportunity

"Gitflow" is a well-known name. It is the branching model Vincent Driessen
published in 2010 ("A successful Git branching model"). People search for it
in three situations:

1. They're **learning Git** and keep hearing "gitflow".
2. Their **team uses Gitflow** and they need to know the commands
   (`feature/`, `release/`, `hotfix/`).
3. They're **choosing a workflow** and want to know whether Gitflow is still a
   good idea. Driessen himself added a 2020 note saying it's often a poor fit
   for teams that ship continuously.

Owning the exact-match domain gives us trust, memorability and some type-in
traffic. But **type-in traffic alone won't pay much.** Real traffic comes
from ranking in search, so content quality decides what this site is worth.

**Positioning:** _The neutral, practical guide to Git workflows: Gitflow, and
when to use something else._ We explain Gitflow better than anyone else, and
we're honest about the alternatives (GitHub Flow, trunk-based development,
GitLab Flow, release branches). That honesty sets us apart from the many thin
"what is gitflow" posts.

### Competition (be realistic)

- Atlassian's Git tutorials, git-scm.com (the Pro Git book), GitHub Docs and
  nvie.com hold the top search results today.
- We don't beat them on authority in year one. We beat them with **better
  visuals, interactivity, and one focused job**: workflows plus the commands
  you need for them.

## 2. Monetization options (ranked)

| # | Option | Effort | Revenue potential | When |
|---|---|---|---|---|
| 1 | **Direct sponsorship** ("GitFlow is supported by X"). One sponsor per site or section, sold monthly. Likely buyers: Git GUI clients (Tower, GitKraken, Fork, SmartGit), hosts (GitHub, GitLab, Bitbucket), CI/CD and code-review tools (stacked-PR tools, merge queues). | Medium (sales) | **Highest per visitor.** The domain name itself is a selling point. | Once traffic is steady |
| 2 | **Developer ad networks:** EthicalAds or Carbon Ads (BuySellAds). One tasteful ad per page. Privacy-friendly and fits the audience. | Low | Modest. Both networks need approval and minimum traffic. | Phase 2 |
| 3 | **Affiliate links:** Git GUI clients, courses (Frontend Masters, Pluralsight, Udemy), books. | Low | Small to modest. Grows with tutorial traffic. | Phase 2 |
| 4 | **Own digital products:** printable Gitflow poster / cheat-sheet PDF, a "Git Workflows for Teams" ebook, a team-workshop deck. Sell through Lemon Squeezy or Gumroad. | Medium | Modest, with high margin. Builds the brand. | Phase 3 |
| 5 | **Newsletter** ("one Git tip a week"). Sell sponsorships in it later. | Low–Medium | Grows over time. The list is an asset you own. | Start collecting emails at launch |
| 6 | **Interactive tools** as traffic magnets: a Gitflow visualizer/simulator, a "which workflow fits my team?" quiz, a command explainer. Free; they earn links and rankings. | Medium–High | Indirect (SEO, links). Could become a paid product. | Phase 3 |
| 7 | **SaaS spin-off:** a GitHub/GitLab app that enforces branch naming, automates releases and changelogs, and visualizes repo flow. | High | Potentially the largest, but it's a real business. | Only once there's a proven audience |
| 8 | **Sell or lease the domain.** A real traffic history raises the price. Get an appraisal and decide whether a buyer (a tools vendor) beats building it out. | Low | One-time. Could be large. | Any time; revisit yearly |
| — | Google AdSense | Very low | Lowest. Developers block ads heavily and AdSense hurts the look. | Fallback only |

**Recommendation:** build the content site cheaply (static, near-zero
hosting cost), collect emails from day one, add EthicalAds/Carbon plus
affiliates once accepted, then sell a direct sponsor slot. The site is built
with an ad/sponsor slot and a "Sponsor" page ready to switch on.

## 3. Roadmap

### Phase 1 — Launch (weeks 1–4)
- [x] Brand: mark, wordmarks, colours, OG image (`/brand`)
- [x] Static site skeleton (`/app`, Astro): home, What is Gitflow, workflow
      comparison, tutorials, cheat sheet, resources, sponsor, about
- [x] First 7 tutorials
- [ ] Deploy to Cloudflare Pages / Netlify (free); point gitflow.com at it;
      HTTPS on
- [ ] Google Search Console + Bing Webmaster; submit `sitemap-index.xml`
- [ ] Privacy-friendly analytics (Plausible, Fathom, or Cloudflare Web
      Analytics)
- [ ] Newsletter provider (Buttondown / ConvertKit); wire the signup form
- [ ] Check the registrar's parking stats to see current type-in traffic

### Phase 2 — Content engine (months 2–4)
- 2 new tutorials per week, aimed at specific searches. Start list:
  `git rebase vs merge`, `undo last commit`, `git cherry-pick`,
  `git stash`, `gitflow vs github flow`, `trunk based development`,
  `git-flow cheatsheet`, `semantic versioning with git tags`,
  `resolve merge conflicts`, `git bisect`, `conventional commits`,
  `monorepo branching`, `release branches`, `feature flags`.
- Curated "best of" link pages for each topic (these earn links and are good
  places for affiliate links).
- Apply to EthicalAds and Carbon. Add affiliate programs.

### Phase 3 — Differentiators (months 4–8)
- **Interactive Gitflow simulator** (click to branch, commit, merge; see the
  graph update; export a diagram). Likely the most-linked page on the site.
- "Which workflow fits my team?" quiz.
- Printable poster / PDF cheat sheet (free version for email signups, paid
  hi-res version).
- Pitch direct sponsors using real traffic numbers.

### Phase 4 — Decide (month 9–12)
- Review: traffic, revenue per 1,000 visits, email list size, sponsor
  interest.
- Choose one: keep growing as a media site, build the SaaS, or sell the
  domain with its traffic history.

## 4. Metrics to watch

- Monthly visitors and search impressions (Search Console)
- Top landing pages and the searches that bring people in
- Email signups as a % of visitors (target 1–2%)
- Revenue per 1,000 visits (combined across sources)
- Backlinks (referring domains)

## 5. Costs

- Domain renewal (already owned)
- Hosting: $0 (static, on a free tier)
- Optional: analytics (~$9–15/mo), newsletter (free tier to start)
- Main cost is **time writing content**

## 6. Risks & notes

- **Trademark:** "Git" is a trademark of Software Freedom Conservancy. Read
  their trademark policy (git-scm.com/about/trademark) before heavy branding
  or selling merchandise. The site already says it isn't affiliated with Git.
  Don't imitate Git's logo or colours (we don't).
- **Gitflow is "out of fashion"** for continuous delivery. That's an
  opportunity, not a threat: the "should I still use Gitflow?" angle is
  exactly the content people search for.
- **AI answers reduce clicks** on simple "how do I" questions. Interactive
  tools, diagrams and downloadable assets keep people coming to the site.
- **Content quality:** every command in every tutorial should be tested
  before it's published.

## 7. Repo layout

```
/PLAN.md          ← this file
/brand/           ← logo, icons, social images, brand guide
/app/             ← the website (Astro, static output)
```

See `app/README.md` for how to run, add tutorials, and deploy.
