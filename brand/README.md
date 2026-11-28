# GitFlow brand

A small, practical identity for gitflow.com. The **mark** is a straight
`main` line with a branch that flows out and merges back. That one picture is
the whole idea of a Git workflow.

## Files

| File | Use |
| --- | --- |
| `logo/gitflow-mark.svg` | Primary app icon / favicon / avatar (dark tile) |
| `logo/gitflow-mark-mono.svg` | One-colour mark, inherits `currentColor` (stickers, embossing, print) |
| `logo/gitflow-wordmark-light.svg` | Mark + "gitflow" for light backgrounds |
| `logo/gitflow-wordmark-dark.svg` | Mark + "gitflow" for dark backgrounds |
| `icons/gitflow-icon-{180,192,512}.png` | Apple touch icon, PWA icons, social avatars |
| `social/og-default.svg` / `.png` | 1200×630 Open Graph / Twitter card |

> The wordmarks use live `<text>`. Before you send them to a printer or
> designer, convert the text to outlines (Figma: *Outline stroke*, Illustrator:
> *Create Outlines*).

## Name & voice

- Written **gitflow** (lowercase) in the logo. In sentences, write **GitFlow**
  when it means the site, and **Gitflow** / **git-flow** when it means the
  branching model.
- Voice: a calm senior engineer at your desk. Plain words, real commands,
  honest trade-offs. Never "10x", never hype.
- Tagline: **Git workflows, explained.**
- Alternates: *Branch with confidence.* · *From first commit to release.*

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| Ink | `#0E1525` | Text on light, dark backgrounds, logo tile |
| Paper | `#F7F8FB` | Light background, text on dark |
| Slate | `#A9B3C7` | Secondary text on dark |
| **Flow green** | `#12B886` | Primary accent, links, CTAs, "flow" in wordmark |
| Main blue | `#4C7DFF` | `main` branch in diagrams |

### Branch palette (diagrams only)

Use the same colour for the same branch type everywhere: in diagrams, in
tutorials and on the cheat sheet. Readers learn the colours and can then
read a diagram at a glance.

| Branch | Hex |
| --- | --- |
| `main` | `#4C7DFF` |
| `develop` | `#9B6BFF` |
| `feature/*` | `#12B886` |
| `release/*` | `#F5A524` |
| `hotfix/*` | `#F2545B` |

We don't use Git's own orange-red (`#F05032`), so we're never mistaken for the
official Git project.

## Type

- **Inter** (variable) for UI and headings. Headings are 700–800 weight with
  slightly negative tracking.
- **JetBrains Mono** (variable) for code, commands and branch names.
- Both are open-source (SIL OFL) and self-hosted on the site via
  `@fontsource`.

## Usage

- Leave clear space around the mark of at least ¼ of its height.
- Don't recolour the mark outside the palette, rotate it, or add effects.
- Add this disclaimer wherever the logo appears next to Git content:
  *"GitFlow is an independent educational site and is not affiliated with
  the Git project or Software Freedom Conservancy."*
