# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a static web portfolio repository for Marquita Snow. It contains a single-page HTML/CSS/JS site with no build system, package manager, or dependencies — everything runs directly in the browser.

## Structure

- `index.html` — Landing page with three animated "door" panels; clicking a door fades to the target page via a JS overlay transition
- `hire.html` — Professional/employer-focused page: structured grid layout, gold-on-dark palette, skills grid, experience timeline
- `collaborate.html` — Collaborator-focused page: animated purple/teal orb background, project cards with gradient accent lines, open invitation section
- `curious.html` — General visitor page: animated star-field canvas with parallax on scroll, narrative story blocks, warm gold palette
- `style.css` — Shared CSS custom properties (color tokens), font imports, and base reset
- `README.md` — Project description

## Development

Open `index.html` directly in a browser — no build step required. To preview changes, refresh the browser.

For a local dev server (optional, avoids CORS issues with assets):
```
python3 -m http.server 8080
```

## Conventions

- Pure HTML/CSS/JS — no frameworks, no bundlers, no npm
- Animations and transitions are CSS-first; JS is used only for interactivity that CSS cannot handle
- Each "door" page is self-contained with its own inline `<style>` block for page-specific styles
- Shared visual identity (fonts, color tokens) lives in `style.css`
