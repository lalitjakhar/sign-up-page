# Sign Up / Sign In Page Templates

A collection of **10 ready-to-use sign-in and sign-up page designs** in plain HTML, CSS and JavaScript. No build step, no dependencies. Open any file in a browser, or use the hub to browse them all.

**Live:** https://lalitjakhar.github.io/sign-up-page/ · **Template hub:** https://lalitjakhar.github.io/sign-up-page/templates/

## Templates

| # | Template | Style |
| --- | --- | --- |
| 01 | [Glassmorphism](templates/01-glassmorphism.html) | Frosted glass over a gradient |
| 02 | [Dark Neon](templates/02-dark-neon.html) | Dark theme with glowing fields |
| 03 | [Minimal Light](templates/03-minimal-light.html) | Clean, underline-style fields |
| 04 | [Split Screen](templates/04-split-screen.html) | Brand panel beside the form |
| 05 | [Brutalist](templates/05-brutalist.html) | Bold borders and hard shadows |
| 06 | [Neumorphism](templates/06-neumorphism.html) | Soft raised and inset shadows |
| 07 | [Animated Gradient](templates/07-animated-gradient.html) | Moving gradient background |
| 08 | [Terminal Retro](templates/08-terminal-retro.html) | Green-on-black terminal look |
| 09 | [Modal Overlay](templates/09-modal-overlay.html) | Form opens in a blurred modal |
| 10 | [Wave Pastel](templates/10-wave-pastel.html) | Pastel header with a wave curve |

## Features

- Sign-in / sign-up tabs with keyboard-friendly markup
- Built-in form validation (required fields, email, minimum password length)
- Prev / Next navigation between templates (bottom bar, or the ← → arrow keys)
- Responsive layouts for phones, tablets and desktops
- Each file is self-contained: inline CSS and JavaScript

## Usage

1. Clone or download the repo.
2. Open `templates/index.html` in a browser, or open any template directly.
3. Copy the template you like into your project and connect the form submit handler to your backend.

```bash
git clone https://github.com/lalitjakhar/sign-up-page.git
cd sign-up-page
# open templates/index.html in your browser
```

## Adding a template

1. Create a new HTML file in `templates/`.
2. Add one entry to the `TEMPLATES` list in `templates/template-nav.js`.
3. Include `<script src="template-nav.js"></script>` before `</body>`.

## Notes

The forms are demo only. They prevent the default submit and show a message. Wire them to your authentication API before using them in production.

## License

Free to use for personal and commercial projects. Credit appreciated.
