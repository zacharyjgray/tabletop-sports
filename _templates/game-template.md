---
# Copy to _games/<slug>.md. The file name becomes the URL: /games/<slug>/
# RULE: top-level fields are verified and render on the live page.
# Anything unconfirmed goes under `draft:` with a why_draft note. It never renders.
layout: game
slug: ""
title: ""
former_names: []          # e.g. [Pursue the Pennant]
related_games: []         # - {name: "Bowl Bound", note: "College companion"}
sports: []                # e.g. [football, college football]
publishers: []            # Current and historical, oldest first
designers: []
first_year:               # Integer. Leave blank if not confirmed.
status:                   # in_print | community_maintained | dormant | defunct
seasons_or_charts:
where_to_buy:
links:
  official: []            # - {name: "Site name", url: "https://...", note: "optional"}
  community: []
  archived: []            # Specific Wayback capture URLs only, never copies
  buy: []                 # No affiliate codes yet
disambiguation:           # Optional, if the name is shared with something else
image:                    # Card header image, e.g. /assets/images/games/<slug>.jpg (4:3, 1200x900 px)
image_alt:                # Short description of the photo for screen readers
image_credit:             # Who took it, and the permission. Required unless it is the owner's own photo.
meta_description:         # One sentence for search results, about 150 characters
summary:                  # Optional homepage blurb. Falls back to meta_description.
sort_order: 100           # Lower numbers list first on the homepage
verified: false           # true once the top-level facts are confirmed
last_checked:             # YYYY-MM-DD
# Unverified pages stay out of search. Delete these two lines when verified.
noindex: true
sitemap: false

draft:
  example_field:
    value: ""
    why_draft: ""
---
Original write-up in Markdown. Leave empty until drafted. Never paste text from another site.
