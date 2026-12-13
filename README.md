# Tabletop Sports Sim Directory

A static directory of tabletop statistical sports simulation games, built with Jekyll for GitHub Pages.

Read [RULES.md](RULES.md) before adding or editing anything.

## Add a game

1. Copy `_templates/game-template.md` to `_games/<slug>.md`. The slug becomes the URL, `/games/<slug>/`.
2. Fill in the fields. Put original write-up prose below the front matter.
3. Keep `verified: false` until the facts are confirmed. Unverified entries show a short "in progress" page, are marked `noindex`, and stay out of the sitemap.
4. When verified, set `verified: true`, list any still-unconfirmed fields in `draft_fields`, and delete the `noindex` and `sitemap` lines.

No template changes are needed to add a game.

## How it fits together

- `_games/` holds one Markdown file per game. Front matter is the data. The body is the write-up.
- `_layouts/game.html` renders a game page, including schema.org `Game` data built only from verified fields.
- `index.html` lists every game. `assets/js/filter.js` adds search, sport, and status filters. The list still works without JavaScript.
- `_includes/buy-box.html` and `_includes/email-signup.html` are the hooks for affiliate links and email capture later. Both are off in `_config.yml`.
- SEO tags come from `jekyll-seo-tag`. The sitemap comes from `jekyll-sitemap`. Both are supported by GitHub Pages.

## Preview locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.
