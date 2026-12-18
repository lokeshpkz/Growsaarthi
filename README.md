# Growsaarthi

**Agency & Brand Showcase Website**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![HTML5](https://img.shields.io/badge/HTML5-SCSS-CC6699.svg)](https://sass-lang.com/)

Growsaarthi is a modern static agency landing website built with HTML5, SCSS/CSS, and modular vanilla JavaScript, featuring an animated preloader, responsive navigation, marquee strips, project showcase, reviews, and team sections.

---

## Features

- **Animated Preloader & Smooth Scroll**: Custom preloader counter and smooth-scroll interactions (`js/utils/smooth_scroll.js`, `js/pre2.js`).
- **Interactive UI Modules**: Follower cursor animation, dynamic marquee, process indicator, client reviews, and team cards (`js/animations/`, `js/utils/`).
- **SCSS Source Included**: Styles authored in `css/style.scss` and compiled to `css/style.css` with sourcemaps.
- **Custom Fonts & Assets**: Self-hosted web fonts and team/showcase imagery under `assets/`.

---

## Project Structure

```text
Growsaarthi/
├── assets/
│   ├── fonts/
│   └── images/
├── css/
│   ├── style.css
│   └── style.scss
├── js/
│   ├── animations/
│   ├── utils/
│   └── main.js
└── index.html
```

---

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/lokeshpkz/Growsaarthi.git
   cd Growsaarthi
   ```

2. **Preview locally**
   Serve the root directory using any static web server:
   ```bash
   npx serve .
   # or:
   python3 -m http.server 8080
   ```

---

## Contributing & Security

- Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
- Report security concerns privately via [SECURITY.md](SECURITY.md).

## License

Licensed under the [MIT License](LICENSE).
