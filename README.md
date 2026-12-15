# Amir Ouni — Portfolio

Personal portfolio website of **Amir Ouni**, software and systems engineer, built with vanilla **HTML, CSS, and JavaScript**. The site has a modern, animated dark/light design with English and French translations.

## Features
- Dark / light theme toggle
- English / French internationalization (i18n)
- Animated hero with typing and code-editor effects
- Live architecture diagram with packet animation
- kubectl-style terminal animation
- Responsive sections and reveal/counter animations
- Custom cursor, magnetic buttons, toast, and confetti effects

## Tech Stack
- HTML5
- CSS3 (custom properties, modular stylesheets)
- Vanilla JavaScript (ES modules)
- No build step or framework required

## Project Structure
~~~
Portfolio/
├── index.html
├── css/
│   ├── variables.css  base.css  layout.css
│   └── components.css sections.css animations.css
├── js/
│   ├── config.js        # Links (GitHub, LinkedIn, repos)
│   ├── i18n.js          # EN/FR translations + language switch
│   ├── main.js          # Navigation, theme, reveal, counters...
│   ├── hero.js          # Loader, typing, code editor animation
│   ├── architecture.js  # Architecture diagram
│   ├── terminal.js      # Terminal animation
│   └── palette.js
├── img/
├── assets/
├── DESIGN.md
└── STRUCTURE.md
~~~

## Getting Started

Just open `index.html` in a browser, or serve the folder locally:

~~~bash
python3 -m http.server 8080
# or
npx serve .
~~~

Then visit http://localhost:8080.

### Customization
- Update social/project links in `js/config.js`
- Update translations in `js/i18n.js`
- Adjust theme colors and design tokens in `css/variables.css`

## Author
**Amir El Ouni (AMIROUNI)** — [GitHub](https://github.com/AMIROUNI)
