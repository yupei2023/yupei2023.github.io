# Yupei Duan · Academic Website and Ph.D. Portfolio

Personal academic website for Yupei Duan, a learning technology researcher,
educator, and designer working across artificial intelligence, immersive
technologies, and STEM education.

The site is built with accessible, dependency-free HTML, CSS, and JavaScript and
is designed for GitHub Pages.

## Site structure

- `/` — Academic homepage
- `/research/` — Research agenda, projects, methods, and contributions
- `/scholarship/` — Publications, manuscripts, presentations, and scholarly materials
- `/pulse/` — Weekly research discovery and literature monitoring
- `/portfolio/` — Evidence-based Ph.D. portfolio
- `/teaching/` — Teaching philosophy and experience
- `/engagement/` — Science communication, service, and leadership
- `/about/` — Biography, professional profiles, and contact

Current website media, fonts, and downloadable documents are organized under
the `assets/` directory.

## Shared publication records

The homepage’s “Recent scholarship” list and the Scholarship page’s “Published
scholarship” list both read from `data/publications.json`. To add or revise a
published work, update that file once. Put new records at the top to keep the
lists in newest-first order. The homepage displays the first five records; the
Scholarship page displays the full list. After the JSON change is pushed,
GitHub Pages serves the same records on both pages automatically.

## Local preview

Open `index.html` directly in a browser, or run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Pulse automation

`/pulse/` is refreshed by `.github/workflows/update-pulse.yml` every Monday at
10:17 a.m. America/Chicago, with a Tuesday fallback at the same time. The
fallback skips if the current week’s edition is already published. This covers
GitHub Actions schedule events that are delayed or dropped. The workflow uses
`scripts/update_pulse.py`, the research themes in `config/pulse-topics.json`,
and the reviewed journal list in `config/pulse-journals.json`. It requires the
repository Actions secret `OPENALEX_API_KEY`. Generated records are stored in
`data/pulse.json`; invalid or incomplete runs fail before replacing the
previous edition.

## Privacy and attribution

The public site excludes student records, identifiable participant data,
confidential manuscripts, reviewer comments, and unapproved intellectual
property. Collaborative research is attributed conservatively, and
Time2Reflect is represented without visual materials.

The site uses Cloudflare Web Analytics for aggregate traffic and performance
measurement. Analytics cookies and direct visitor identification are not used.
