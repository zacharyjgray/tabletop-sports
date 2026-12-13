---
layout: default
title: About this directory
description: Who runs this directory of tabletop sports simulation games, how facts are checked, and how to get in touch.
permalink: /about/
---
# About this directory

This site lists tabletop statistical sports simulation games. These are the dice, card, and chart games that let you replay real seasons at a table. Some have been in print for decades. Others live on through fans who still make new charts.

The goal is simple. Help people find these games, see who makes them now, and keep interest in the hobby alive.

## How entries are written

- Every description on this site is original writing.
- Facts such as names, publishers, designers, and years are checked against reliable sources before they appear.
- If a fact cannot be confirmed yet, it stays off the page. Entries still being researched are marked as in progress.
- We link to live sites. For sites that have gone offline, we link to a saved copy on the Internet Archive. We do not copy or host anyone else's work without written permission.

## Who runs it

The directory is written and maintained by {{ site.author }}.
<!-- PLACEHOLDER: owner bio to be written. Mention DICEBALL and GRIDIRON Classic here if desired. -->

## Contact {#contact}

Do you make one of these games, run a fan site, or spot an error? Please get in touch. Corrections and new chart sources are always welcome.

{% if site.contact_email != "" -%}
Email: <a href="mailto:{{ site.contact_email }}">{{ site.contact_email }}</a>
{%- elsif site.contact_form_url != "" -%}
<a href="{{ site.contact_form_url }}">Use the contact form</a>.
{%- else -%}
Contact details are coming soon.
{%- endif %}
