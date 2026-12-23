# Oscar Shen’s portfolio

A five-page Quarto website for UCLA STATS 140XP. The rendered copy is in `docs/`.

## Preview or edit

Open `docs/index.html` to browse the site locally. All fonts and images are bundled with the project.

To edit, open `oscarshen.Rproj` in RStudio or open the project folder in a text editor. Install the [Quarto CLI](https://quarto.org/docs/get-started/) for local rendering. Run these commands from the folder containing `_quarto.yml`.

```sh
quarto preview
```

Preview shows edits as you make them. Run the following command to rebuild all five pages in `docs/`.

```sh
quarto render
```

The original project used Quarto 1.8.27. The pages use Markdown and HTML and require no R or Python packages.

## Publish

**Netlify.** Unzip the project and drag the `docs` folder to [Netlify Drop](https://app.netlify.com/drop). `index.html` is directly inside the folder you drop.

**GitHub Pages.** Unzip the full Quarto project and upload its contents to the root of a GitHub repository. Include `docs/`. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/docs**, then save. After editing a page, run `quarto render` and commit the changed source files and `docs/` together.

For the course submission, use the published website URL and the GitHub repository URL.

## Where to edit

| File | Content |
| --- | --- |
| `index.qmd` | Home introduction and featured projects |
| `includes/_curiosities.qmd`, `assets/curiosities.js` | Homepage card navigation, investment recovery, and birthday probabilities |
| `includes/_more-curiosities.qmd`, `assets/curiosities.js` | Spam filter, bus wait, and three-door experiments |
| `includes/_lap-demo.qmd`, `assets/lap-demo.js` | Formula One lap comparison |
| `projects.qmd` | App links, project descriptions, data sources and the STATS 140XP poster |
| `about.qmd` | Biography, skills, education, and awards |
| `includes/_experience.qmd` | Roles in the work experience section |
| `includes/_courses.qmd` | Course codes and titles, grouped by department |
| `resume.qmd` | Resume page and download links |
| `assets/Oscar-Shen-Resume.pdf`, `assets/resume-preview.webp` | Downloadable resume and its one-page preview. Replace both when updating the resume. |
| `contact.qmd` | Email and LinkedIn |
| `includes/layout.html` | Shared navigation, header contact link and footer |
| `assets/styles.css` | Typography, colors, and layout |

## Project media

The full STATS 140XP poster is in `assets/stats140_poster.pdf`. Its linked preview is `assets/stats140-poster.webp`. The project description distinguishes the LAPD stop records cited on the poster from the related LA crime dataset.

Airly and ETF Arena each have a homepage cover and a Projects overview in `assets/`. The illustrations use Airly’s sample journal and artwork and ETF Arena’s sample bracket and trophy. The ETF illustration uses six-month returns through December 22, 2026. These images are static and do not require an API or a live app connection.

## Artwork

The maps use 2024 U.S. Census Bureau [TIGER/Line roads](https://www.census.gov/geographies/mapping-files/time-series/geo/tiger-line-file.html) and [cartographic boundaries](https://www.census.gov/geographies/mapping-files/time-series/geo/cartographic-boundary.html). The county map shows the Digital Humanities study area. The street maps frame the West Los Angeles postcard and the LAPD project.

The portrait and resume were supplied by Oscar Shen. The bundled Instrument Serif, DM Sans, and IBM Plex Mono fonts include their licenses in `assets/fonts/`.
