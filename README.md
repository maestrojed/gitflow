# gitflow.com

- `PLAN.md`: strategy, monetization options, roadmap
- `brand/`: logo, icons, social image, brand guide
- `app/`: the website (Astro, static). See `app/README.md`.

## Deploy

Pushing to `main` builds `app/` and deploys `app/dist/` to GitHub Pages via
`.github/workflows/deploy.yml`. The built output is never committed.

The old Drupal site is preserved on the `archive/*` branches.
