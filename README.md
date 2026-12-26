# Oscar Shen’s portfolio

The editable Quarto project and its static output are included. Open `docs/index.html` for a local preview. The site needs no API keys, backend or external font service.

## Publish the included build

The site root is `docs/`. Deploy its **contents** if your host expects an index file at the root. Keep the entire folder structure intact, including `docs/assets/fonts/` and both PDFs.

- **GitHub and Vercel** — Commit the updated Quarto source and `docs/` together. With the repository root as the Vercel project root, use the Other framework preset, leave the build command empty and set the output directory to `docs`. An existing project that already serves `docs/` can keep its current settings.
- **GitHub Pages** — Deploy from the branch containing your changes with `/docs` as the publishing folder.
- **Netlify** — Upload the rendered `docs` folder.

When updating a checkout, replace the old site files and remove obsolete assets. Keep the repository’s own Git metadata, domain configuration and deployment settings.

## Edit and rebuild

Open `oscarshen.Rproj` in RStudio or open this folder in a text editor. The original project used Quarto 1.8.27. With the [Quarto CLI](https://quarto.org/docs/get-started/) installed, run the following from the directory containing `_quarto.yml`.

```sh
quarto preview
```

To regenerate the deployable files after editing, run

```sh
quarto render
```

No R or Python packages are needed. The included HTML was generated with Pandoc using the shared template and expanded Quarto includes. A full Quarto render may change markup formatting.

## Site files

| Source | Purpose |
| --- | --- |
| `index.qmd` | Introduction, Curiosities and links to Projects and About |
| `includes/_curiosities.qmd`, `includes/_lap-demo.qmd`, `includes/_more-curiosities.qmd` | Six interactive Curiosities cards |
| `assets/curiosities.css`, `assets/curiosities.js`, `assets/lap-demo.js` | Card layout, navigation, sliders and the three-door game |
| `projects.qmd` | All four projects, links, artwork and poster |
| `about.qmd` | Biography, direct resume link, skills, education and awards |
| `contact.qmd` | Email and LinkedIn |
| `resume.qmd` | Existing bookmark for visitors who saved the former resume page |
| `includes/layout.html` | Navigation, metadata, stylesheets and footer |
| `includes/_experience.qmd`, `includes/_courses.qmd` | Work experience and course lists |
| `includes/_postcard.qmd`, `includes/_study-map.qmd` | Portrait and research map |
| `assets/styles.css`, `assets/portfolio.js` | Page styles, portrait flip and county highlighting |

## Media and typography

The About link opens `assets/Oscar-Shen-Resume.pdf`. The bookmarked resume page also uses `assets/resume-preview.webp`. Update both when revising the document. The STATS 140XP poster uses `assets/stats140_poster.pdf` and `assets/stats140-poster.webp`.

The two app illustrations are original editorial artwork. The Index Runway illustration is conceptual and does not represent actual market data. The maps use 2024 U.S. Census Bureau [TIGER/Line roads](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html) and [cartographic boundaries](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html).

The shared stylesheet `assets/fonts/faces.css` embeds the supplied Instrument Serif regular and italic, DM Sans and IBM Plex Mono WOFF2 files. A short script in the layout starts decoding them before the browser lays out the page. The CSS also works with JavaScript disabled. The stylesheet can be cached across pages. If using a custom Content Security Policy, allow data URLs for fonts. Original font files and licenses are in `assets/fonts/`.
