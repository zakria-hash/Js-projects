# NexStoneTech website: five design options

Open any `htmlN/index.html` in a browser. No build step. Fonts load from Google Fonts, so use an internet connection to see them as designed.

| Folder | Style | Palette (proposal) |
|---|---|---|
| html1 | Dark product style | Near-black, blue, cyan |
| html2 | Light corporate, tabbed services | White, blue |
| html3 | Bold typographic, marquee strip | Amethyst, ember, obsidian |
| html4 | Bento grid | Teal, amber |
| html5 | Split screen, fixed left panel | Graphite, yellow |

All five share the same honest copy and the same `script.js` (each feature only runs if its markup is on the page).

## Hooks included
- "What are you trying to fix?" buttons: pre-fill the contact message and jump to the form.
- Cost calculator (html1, html3, html4, html5): uses only the visitor's own numbers.
- Sticky "Tell us what you need" button after the first screen.
- FAQ, process steps, mobile menu, keyboard-friendly tabs (html2), scroll spy (html5).

## Rules followed
No invented clients, numbers, awards, testimonials or guarantees. Only verified facts are used: UK registered company, number 17512235, registered office in Manchester, and the three registered activities.

## Before launch (search for `ph` or the square brackets)
1. Replace `[YOUR EMAIL]`, `[YOUR PHONE]`, `[YOUR DOMAIN]`.
2. Confirm or remove `[CONFIRM WITH CLIENT]` (estimate promise) and `[CONFIRM REPLY TIME]`.
3. Add real Privacy policy and Terms pages.
4. The contact form is NOT connected to email. It only validates and shows a demo message. Connect it to a form service or a backend.
5. Replace the text wordmark with the client's logo (look for `LOGO:` comments).
6. Replace proposal colors once the client supplies a brand guide (colors are in `:root` at the top of each `style.css`).
7. Confirm the service list and the five process steps with the client. They are proposals.
8. The calculator's starting numbers are examples. Keep the "examples, not real data" note.
