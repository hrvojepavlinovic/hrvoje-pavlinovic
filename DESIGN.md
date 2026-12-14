---
name: Hrvoje Pavlinović
description: An engineering portfolio with the typography and photography of a local football programme.
colors:
  primary: "#204cf4"
  primary-hover: "#1739c5"
  paper: "#fafaf8"
  ink: "#141518"
  muted: "#535760"
  line: "#dedfdf"
  white: "#ffffff"
  charcoal: "#141519"
  night-ink: "#f5f5f3"
  night-link: "#91acff"
  pitch: "#c0fa44"
typography:
  display:
    fontFamily: "Manrope, Source Sans 3, sans-serif"
    fontSize: "clamp(3.75rem, 7.85vw, 6rem)"
    fontWeight: 800
    lineHeight: 1.005
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Manrope, Source Sans 3, sans-serif"
    fontSize: "clamp(2rem, 3.65vw, 2.95rem)"
    fontWeight: 780
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Source Sans 3, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.53
  action:
    fontFamily: "Manrope, Source Sans 3, sans-serif"
    fontSize: "0.975rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.012em"
rounded:
  field: "4px"
  image: "8px"
  action: "0.55rem"
  feature: "1rem"
spacing:
  actions: "0.875rem"
  columns: "clamp(1.75rem, 4vw, 4.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    padding: "0.8rem 1.3rem"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
    padding: "0.8rem 1.3rem"
  button-pitch:
    backgroundColor: "{colors.pitch}"
    textColor: "{colors.ink}"
    typography: "{typography.action}"
    rounded: "{rounded.action}"
  search:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0.6rem 0.85rem"
---

# Hrvoje Pavlinović

## Overview

The design takes its cues from a local football programme. A two-line name and a
black-and-white portrait printed over cobalt ink introduce the engineer. Company
marks lead to a piece of work and an account from the person who saw it ship.

Generous margins and open columns leave room for full quotations. A night match
gives PLAYGRND its own place on the page. A reader can jump straight to the
moment a goal was scored.

## Colors

Cobalt links and the dot in the hp mark connect the typography to the portrait.
Warm white paper carries near-black text. Dark mode uses charcoal, pale type and
lighter blue links. A solid blue action retains white lettering in both themes.
Give keyboard focus a visible outline in either theme.

**Product identity.** Keep lime inside PLAYGRND artwork, its wordmark and its
investor action.

## Typography

Use self-hosted Manrope for titles and navigation. Include the Latin Extended
subset for Pavlinović. The mobile name scales from 3rem to 4.75rem with a
smaller rule below 370px. Source Sans 3 carries the body, roles and quotations.
Reserve monospaced text for code and compact technical lists. The PLAYGRND
wordmark uses heavy Rubik at a nine-degree slant. Barlow Condensed italic sets
the replay cover headline.

## Layout

The outer frame grows to 70rem. The fixed header is 5rem tall on desktop. Allow
for its height when following a fragment. The introduction pairs a slightly
wider text column with the portrait. At 700px and below the portrait comes first
and the six company marks occupy two rows. At 767px and below the match image
sits above the copy and the work rows become single columns.

Desktop project entries place the image on the right. Small screens bring it
above the text. In a prototype gallery, the desktop view spans both phone
columns on small screens. Preserve image dimensions and descriptive
alternatives.

## Elevation & Depth

Use one divider per boundary. For stacked rows use the shared `divided-list`
pattern. It draws a rule only between visible siblings. The next section owns
its top edge. Check the last row against that section with disclosures open,
closed and absent, on narrow and wide screens.

Use fine horizontal rules between employers, projects and articles. The
portrait's ink and torn edge belong to the artwork. A directional dark overlay
keeps text readable over the pitch. On narrow screens the text has its own solid
background. Body copy and links are present before hydration. Respect reduced
motion.

## Shapes

Buttons have slightly rounded corners. The larger match photograph can carry a
wider radius, while product captures use a close-fitting outline. The replay
control is a capsule with a round play icon. Leave the portrait silhouette open.

## Components

### Navigation and contact

Use the compact hp mark as the home link. Preserve the skip link, visible route
state, theme switch and 44px navigation targets. The native mobile dialog
contains keyboard focus, closes with Escape, returns focus to the trigger and
dismisses at desktop width. Without JavaScript, expose ordinary links. Theme
selection still works if browser storage is unavailable.

The filled action opens an email. The outlined action opens the CV. In the
PLAYGRND feature the lime action leads to the English investor pitch. Keep the
investment email separate from general contact.

### Work, projects and CV

Present work and the signed recommendation together. Keep the matching company
mark, name, job title and source link. Use plain technical lists. Distinguish
products from the studio and archived experiments. On a case study, describe who
built the product, its workflow, architecture and key decisions. Label prototype
screenshots above the gallery and link to each full image.

Show experience before skills on the CV. Keep the summary, all six complete
recommendations and both PDF download links. Their data comes from
`data/cv.json`. About keeps personal details, career and interests together.
Show retrieval dates with optional statistics in a native disclosure.

### Writing and article tools

Keep three featured notes followed by dated rows. Native GET search covers
titles, descriptions and tags, including an empty state without JavaScript. Use
a bounded reading measure, visible list markers, and locally scrolling code and
tables. Preserve authored HTML, Markdown exports and public view counts.

Add stable h2 and h3 anchors at render time. The desktop rail contains the
outline and progress. Pin it only if it fits beneath the actual header. Recheck
on resize, zoom, and copy fallbacks. Otherwise scroll with the page and show
measured progress beneath the header. At the end activate the final section and
reach completion when the article ends. Mobile shows the outline before the
article. Each section retains a visible copy-link action.

Keep X, LinkedIn, email, copy and Markdown actions together once below the
article. Start the clipboard write within the click. Offer selectable text or a
download and retry on failure. Preserve like counts and loading and error
feedback. Show up to two editorially related articles outside the measured body.
Topics link to archive search. Archived notes retain direct URLs.

### Social previews

Run `deno run -A scripts/generate-social-images.mjs` for the icons and versioned
1200×630 page covers. The PLAYGRND cover pairs a short replay headline with the
number 10 under floodlights. Keep both legible at thumbnail size.
`deno run -A scripts/generate-article-social-images.mjs` updates the article
manifest and content-hashed title images after publishing or retitling. Preserve
authored covers, dimensions, MIME types and the generic fallback.

## Do's and Don'ts

- Pair each engineering claim with the relevant work or source.
- Show a date and unit with public product figures.
- Keep the goal replay, pitch and email independently accessible.
- Don't crop recommendations or hide them in a carousel.
- Don't add a coloured ring around the portrait.
- Don't present prototype scores as live results.
