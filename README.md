<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/ioom-pdf-logo-dark.png">
    <img src="docs/images/ioom-pdf-logo.png" width="144" height="144" alt="Ioom PDF logo, a black bear holding papers beside a small black cube">
  </picture>
</p>

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/ioom-pdf-wordmark-dark.png">
    <img src="docs/images/ioom-pdf-wordmark.png" width="190" height="45" alt="Ioom PDF">
  </picture>
</h1>

<p align="center">
  <strong>The interactive website for <a href="https://github.com/theorionaltas/ioom-pdf">Ioom PDF</a></strong><br>
  Follow a paper from its annotated PDF page to Markdown and JSON.<br>
  <a href="https://paper-ioom.github.io/ioom-pdf-site/">Visit the site</a> · <a href="https://github.com/Paper-Ioom/ioom-pdf-site/tree/v0.5">v0.5</a> · <a href="#local-preview">Local preview</a> · <a href="#editing">Editing</a> · <a href="#license">License</a>
</p>

<p align="center">
  <img src="docs/images/site.gif" width="864" alt="The bear files three pages, scores a basket and opens a side-by-side paper and Markdown view.">
</p>

Choose Chinese, English or Japanese on the opening screen. Scroll down or press ↓ to enter the examples. Select a paper, switch between Markdown and JSON, then open the annotated page to compare it with the rendered result.

The six examples cover columns and equations, author affiliations, OCR, tables, figures and pseudocode. Everything runs from bundled examples. The website does not upload or parse visitor files. The animation follows the system preference for reduced motion.

Continue down to compare benchmark results and explore the engine architecture. Select a highlighted score or a diagram component to read the bear’s explanation. On the usage page, select the bear icon in the terminal to switch from the simulation to annotated commands you can copy one line at a time.

## Local preview

Serve the repository root over HTTP so the page and its interactive SVG share an origin.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/). To preview a language, add `?lang=zh`, `?lang=en` or `?lang=ja`. The root forwards to `opening/` and preserves the query string. No build step is required.

## Editing

- `opening/ioom.svg` contains the character, scenes and timing.
- `opening/thoughts.js` holds the bear’s three-line remarks in each language. The benchmark remarks use the engine’s v0.2 measurements.
- `opening/intro.js` and `locales/` contain the homepage and example copy.
- `opening/reader.js` renders the bundled excerpts with Marked and KaTeX.
- `opening/comparison.js` holds the engine tag, ODL scores, five rounds of paper regression checks, JSON export timings and the local LiteParse comparison. Update it alongside [the engine benchmark logs](https://github.com/theorionaltas/ioom-pdf/blob/v0.2/docs/benchmark.md).
- `opening/comparison.js` and `opening/engine.js` guide the benchmark and architecture tours.
- `opening/usage.js` runs the terminal simulation and handles command copying.
- `opening/sound.js` generates the sound effects in the browser.

## License

Original website materials are covered by the [Ioom PDF Website License](LICENSE). Private, noncommercial evaluation of unmodified copies is permitted. Contact the rights holder before adapting, publishing or distributing them.

The website version is independent of the parser version. The [engine](https://github.com/theorionaltas/ioom-pdf) and the logo and wordmark artwork sourced from it retain their [MIT terms](docs/images/LICENSE).

## Credits

The annotated examples are adapted from [Li et al.](https://proceedings.mlr.press/v235/li24ca.html), [Kass et al.](https://doi.org/10.1371/journal.pcbi.1004961) and [Grimm et al.](https://doi.org/10.1371/journal.pcbi.1014419) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The demos add layout annotations and show selected extracts.

The bundled font subsets are derived from [Maple Mono](https://github.com/subframe7536/maple-font) and renamed Ioom Site Mono. See the [font license](opening/fonts/OFL.txt) and the licenses for [Marked](opening/vendor/marked.LICENSE.md) and [KaTeX](opening/vendor/katex.LICENSE).
