# CLAUDE.md

## Repository overview

Static personal portfolio site with a "three doors" concept. No build step,
no package manager, no framework — pure HTML/CSS/JS delivered directly from
the file system or any static host.

**Active development branch:** `claude/portfolio-three-doors-ESLnb`  
The `tutorial-branch` holds only the original `README.md` and is the
default/trunk branch.

---

## File structure

```
index.html          Landing page — the three-door chooser
style.css           Shared base: tokens, typography, .btn, .backlink,
                    .reveal animation, .transition overlay
landing.css         Landing-specific layout and door styles
landing.js          Door-open animation + cursor parallax on glow orb
hire.html           Door I — professional pitch page
hire.css            Door I styles
collaborate.html    Door II — creative collaboration page
collaborate.css     Door II styles
curious.html        Door III — interactive terminal UI
curious.css         Door III styles (scanlines, terminal chrome, etc.)
curious.js          Terminal shell: commands, boot sequence, easter eggs
```

---

## Architecture patterns

### CSS custom properties (design tokens)
All colours, fonts, spacing constants, and easing are defined as CSS variables
on `:root` in `style.css`. Always use tokens; never hardcode raw values.

```css
/* Correct */
color: var(--ink-dim);
/* Wrong */
color: #a8a5b5;
```

Core tokens:
- **Colours:** `--bg`, `--bg-2`, `--ink`, `--ink-dim`, `--muted`, `--line`, `--line-strong`
- **Accents:** `--accent-gold`, `--accent-teal`, `--accent-violet`
- **Fonts:** `--serif` (Fraunces), `--sans` (Inter), `--mono` (JetBrains Mono)
- **Misc:** `--maxw` (1200px), `--ease` (custom cubic-bezier)

### Per-page CSS split
`style.css` contains only truly shared rules. Each page has its own
`<page>.css` file. Keep landing/hire/collaborate/curious concerns in their
respective files.

### JavaScript — IIFE modules
All JS is wrapped in an immediately-invoked function expression `(() => { ... })()`.
No global variables. No external dependencies. ES2020+ syntax is fine (modern
browsers only, no transpilation).

### Page transitions
Navigation between pages uses a `.transition` overlay div (defined in
`style.css`, instantiated in each page's HTML). `landing.js` adds
`is-active` to it before `window.location.href` fires. Interior pages
should do the same if they add outbound navigation.

### Entrance animations
Staggered reveal uses the `.reveal` utility class + `--delay` CSS variable:
```html
<div class="reveal" style="--delay: 200ms">…</div>
```
Respects `prefers-reduced-motion` (declared in `style.css`).

---

## Terminal (curious.js) conventions

Commands are plain functions on the `commands` object — add a new one there.
Async commands must be `async` and `await` `typeLine()` or `sleep()` calls.

Key helpers:
- `append(html, cls)` — immediately renders an HTML line
- `typeLine(text, cls, speed)` — types text character-by-character, returns Promise
- `spacer()` — inserts blank line after a block
- `echoCommand(cmd)` — echoes the user's input with the prompt prefix
- `escapeHtml(s)` — must be used on any user-supplied content before inserting into HTML

Line modifier classes: `line--accent`, `line--muted`, `line--err`, `line--ok`, `line--cmd`

---

## Running locally

No build step needed:

```bash
# Option A — open directly
open index.html

# Option B — local server (avoids any CORS edge cases)
python3 -m http.server 8000
# then visit http://localhost:8000
```

---

## Personalisation checklist

The portfolio ships with placeholder identity. Before publishing, replace:

| Placeholder | Replace with |
|---|---|
| `Marquita` / `marquita` (name text) | Your name |
| `hello@example.com` | Your contact email |
| Stats, quotes, case studies in `hire.html` | Real content |
| Books in `curious.js` `reading()` | Your current reading |
| Music in `curious.js` `nowplaying()` | Your actual picks |
| Stack tags in `curious.js` `stack()` | Your real tools |
| `about()` bio copy | Your own words |

---

## Style conventions

- **Formatting:** 2-space indent in HTML/CSS/JS. Double-quotes for HTML attributes.
- **CSS selectors:** BEM-style (`block__element--modifier`). Page-scoped blocks use the page name as the root (`landing__header`, `terminal__chrome`).
- **No framework, no utility-class soup.** Write semantic class names.
- **Inline SVG** for icons — no icon font, no external sprite. Keep `aria-hidden="true"` on decorative SVGs.
- **Accessibility:** interactive elements need visible focus styles; landmark regions need `aria-label` when their role is ambiguous; live regions (`aria-live`) used on the terminal output.
- **Comments** only where the why is non-obvious (e.g. the Konami sequence listener skipping single-char keys when the input is focused).

---

## Git workflow

- Default/trunk: `tutorial-branch`
- Feature work: `claude/<description>-<id>` branches
- Commit messages: short imperative summary. No ticket references needed.
- No CI, no linter, no test suite — validate by opening the pages in a browser.
