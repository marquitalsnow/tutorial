# Portfolio — Three Doors

A small static portfolio site. The landing page offers three doors, each
leading to a distinctly different experience:

- **Door I — Hire me** (`hire.html`): clean, editorial, professional. Pitch,
  pillars, selected work, testimonials, and a contact block.
- **Door II — Collaborate** (`collaborate.html`): warm and creative. Topics
  of interest, projects on the workbench, and a free-form pitch form.
- **Door III — Just curious** (`curious.html`): a playful mini-terminal.
  Try `help`, `poem`, `matrix`, or the Konami code.

## Files

```
index.html          landing with the three doors
style.css           shared base (typography, reveal, buttons)
landing.{css,js}    landing-specific styles + door-open transition
hire.{html,css}     door I
collaborate.{html,css}  door II
curious.{html,css,js}   door III (interactive terminal)
```

## Running locally

It's pure HTML/CSS/JS — no build step. Open `index.html` directly, or:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customising

All copy uses "Marquita" as a placeholder name and `hello@example.com` as
the contact email. Search-and-replace both to make it yours. Stats, quotes,
case studies, and terminal commands in `curious.js` are all meant to be
edited.
