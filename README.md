# Ioom PDF website

The static website for [Ioom PDF](https://github.com/theorionaltas/ioom-pdf) includes an animated SVG introduction and six PDF extraction examples in Chinese, English and Japanese.

## Local preview

Serve the repository root over HTTP so the page and its interactive SVG share an origin.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/). To preview a language, add `?lang=zh`, `?lang=en` or `?lang=ja`. The root forwards to `opening/` and preserves the query string. No build step is required.

## Editing

- `opening/ioom.svg` contains the character, scenes and timing.
- `opening/thoughts.js` holds the bear’s three-line remarks in each language. The benchmark remarks use the engine’s v0.1.9 measurements.
- `opening/intro.js` and `locales/` contain the homepage and example copy.
- `opening/reader.js` renders the bundled excerpts with Marked and KaTeX.

## Credits

The annotated examples are adapted from [Li et al.](https://proceedings.mlr.press/v235/li24ca.html), [Kass et al.](https://doi.org/10.1371/journal.pcbi.1004961) and [Grimm et al.](https://doi.org/10.1371/journal.pcbi.1014419) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The demos add layout annotations and show selected extracts.

The bundled font subsets are derived from [Maple Mono](https://github.com/subframe7536/maple-font) and renamed Ioom Site Mono. See the [font license](opening/fonts/OFL.txt) and the licenses for [Marked](opening/vendor/marked.LICENSE.md) and [KaTeX](opening/vendor/katex.LICENSE).
