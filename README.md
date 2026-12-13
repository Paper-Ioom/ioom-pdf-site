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
  <strong>Explore <a href="https://github.com/Paper-Ioom/ioom-pdf/tree/v0.2">Ioom PDF v0.2</a>, a local Swift parser for research papers on macOS.</strong><br>
  Compare an annotated PDF page with its Markdown and JSON output.
</p>

<p align="center">
  <a href="https://paper-ioom.github.io/ioom-pdf-site/?lang=en">Open the demo in English</a> · <a href="https://paper-ioom.github.io/ioom-pdf-site/?lang=zh">中文版</a> · <a href="https://paper-ioom.github.io/ioom-pdf-site/?lang=ja">日本語版</a><br>
  <a href="#benchmarks">Benchmarks</a> · <a href="#local-preview">Local preview</a> · <a href="#editing">Editing</a> · <a href="#license">License</a>
</p>

<p align="center">
  <a href="https://paper-ioom.github.io/ioom-pdf-site/?lang=en">
    <img src="docs/images/site.gif" width="960" alt="Ioom PDF walkthrough showing an annotated paper, author affiliations, Markdown and JSON, ODL-Bench scores, five rounds of paper tests and the v0.2 terminal commands.">
  </a>
</p>

## Try the demo

Scroll down or press <kbd>↓</kbd> after the opening animation. Choose **Authors &amp; affiliations** to follow the superscripts from the author list to the printed addresses. Switch between **Markdown** and **JSON**, or open the annotated page to read it alongside the extracted text.

The other five examples cover two-column reading order and equations, scanned text, tables, figures and pseudocode. All six examples use bundled excerpts. The site has no file upload and respects your system setting for reduced motion.

Continue past the comparisons to explore the Swift frameworks, parser architecture and processing steps. In the terminal demo, select the bear to reveal commands you can copy for JSON, Markdown, LaTeX or Swift integration. To parse your own files, follow the [engine quick start](https://github.com/Paper-Ioom/ioom-pdf/tree/v0.2#quick-start).

## Benchmarks

Select a row label or highlighted value for an explanation. **Method and raw data** opens the corresponding section of the [v0.2 benchmark report](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmark.md).

| View | What the demo shows |
| --- | --- |
| [Quality](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmark.md#odl-bench-corpus) | ODL-Bench scores for reading order, tables and headings. Ioom PDF v0.2 scored **0.8792** overall on 200 pages, compared with 0.8791 for v0.1.9. |
| [Paper tests](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmark.md#paper-regression) | Five rounds covering **154 PDFs and 3,096 pages**. Every input exported to both formats. JSON matched byte for byte with one and four workers. |
| [Exports](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmark.md#paper-exports) | Median time and peak memory for seven JSON export configurations on an Apple M2 Pro. The 22-page FedBAT paper took 0.275 s without LaTeX and 1.151 s with it. |
| [LiteParse](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmark.md#local-parser-comparison) | A separate comparison with LiteParse 2.23.3 on FedBAT and two scanned PLOS pages. It checks reading order, numeric table cells and OCR alongside time and memory. |

**Reading the paper tests**

An ordered byline counts as a match only if the full list of names appears in the expected order. Each author paired with one address counts as a link.

- Round four matched **3,576 of 3,578 links**. Two differed on a diacritic in the same address.
- Round five matched **3,446 of 3,446 distinct links** across 49 PDFs. Seven people had no clear affiliation, so the parser left them unassigned.

We used both ODL-Bench and the paper samples during development. The paper set includes 26 controlled variants. Treat these results as regression checks on known layouts. [See the per-input results](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmarks/v0.2-papers.csv).

## Local preview

Serve the repository root over HTTP so the page and interactive SVG share an origin. No build step is required.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [English](http://127.0.0.1:8000/?lang=en), [中文](http://127.0.0.1:8000/?lang=zh) or [日本語](http://127.0.0.1:8000/?lang=ja). The root forwards to `opening/` and preserves the language query.

## Editing

| Area | Files |
| --- | --- |
| Opening animation, dialogue and sounds | `opening/ioom.svg`, `opening/thoughts.js`, `opening/sound.js` |
| Annotated examples and reader | `opening/index.html`, `opening/intro.js`, `opening/reader.js`, `assets/demo-*.webp` |
| Comparison data, engine tag and guided diagrams | `opening/comparison.js`, `opening/engine.js` |
| Terminal simulation and copyable commands | `opening/usage.js` |
| Interface text and benchmark explanations | `locales/en.js`, `locales/zh.js`, `locales/ja.js` |

When the parser changes, check the four comparison views against the [engine logs](https://github.com/Paper-Ioom/ioom-pdf/blob/v0.2/docs/benchmark.md), update all three languages and verify the commands. Refresh `docs/images/site.gif` from the English demo after the pages are ready. The website has its own [release history](https://github.com/Paper-Ioom/ioom-pdf-site/tags).

## License

Original website materials are covered by the [Ioom PDF Website License](LICENSE). Private, noncommercial evaluation of unmodified copies is permitted. Contact the rights holder before adapting, publishing or distributing them.

The website version is independent of the parser version. The [engine](https://github.com/Paper-Ioom/ioom-pdf) and the logo and wordmark artwork sourced from it retain their [MIT terms](docs/images/LICENSE).

## Credits

The annotated examples are adapted from [Li et al.](https://proceedings.mlr.press/v235/li24ca.html), [Kass et al.](https://doi.org/10.1371/journal.pcbi.1004961) and [Grimm et al.](https://doi.org/10.1371/journal.pcbi.1014419) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The demos add layout annotations and show selected extracts.

The bundled font subsets are derived from [Maple Mono](https://github.com/subframe7536/maple-font) and renamed Ioom Site Mono. See the [font license](opening/fonts/OFL.txt) and the licenses for [Marked](opening/vendor/marked.LICENSE.md) and [KaTeX](opening/vendor/katex.LICENSE).
