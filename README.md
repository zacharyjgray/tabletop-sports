# Tabletop Sports Sim Directory

A static directory of tabletop statistical sports simulation games, built with Jekyll for GitHub Pages.

Read [RULES.md](RULES.md) before adding or editing anything.

## Add a game

1. Copy `_templates/game-template.md` to `_games/<slug>.md`. The slug becomes the URL, `/games/<slug>/`.
2. Fill in the fields. Put original write-up prose below the front matter.
3. Put only confirmed facts in top-level fields. Put anything unconfirmed under `draft:` with a `why_draft` note. Drafts never render.
4. Keep `verified: false` until there is enough confirmed to show. Unverified entries show a short "in progress" page, are marked `noindex`, and stay out of the sitemap. When verified, set `verified: true` and delete the `noindex` and `sitemap` lines.

5. Optional: add a card image. Save a 1200 x 900 JPEG (4:3) to `assets/images/games/<slug>.jpg` and set `image`, `image_alt`, and `image_credit`. Without one, the card shows a colored placeholder with the title. See the image rules in RULES.md.

No template changes are needed to add a game.

## How it fits together

- `_games/` holds one Markdown file per game. Front matter is the data. The body is the write-up.
- `_layouts/game.html` renders a game page, including schema.org `Game` data built only from top-level (verified) fields.
- `index.html` lists every game. `assets/js/filter.js` adds search, sport, and status filters. The list still works without JavaScript.
- `_includes/buy-box.html` and `_includes/email-signup.html` are the hooks for affiliate links and email capture later. Both are off in `_config.yml`.
- SEO tags (title, description, canonical, Open Graph) come from `_includes/seo.html`. The sitemap comes from `jekyll-sitemap`, which GitHub Pages supports.

## Preview locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
