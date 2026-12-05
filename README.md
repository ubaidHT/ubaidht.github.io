# ubaidht.github.io

Personal website of Ubaid Tantary. Plain HTML, CSS and a little JavaScript, served by GitHub Pages.

- `index.html` about, news and selected publications
- `publications.html`, `cv.html`, `teaching.html`
- `style.css` layout and colours (light and dark)
- `site.js` the publication list
- `profile.jpg` photo. Until this file exists the site uses the photo from the PMU faculty page, and shows initials if neither loads.

To add a paper, copy an entry at the top of `PUBS` in `site.js` and edit it.
Titles and abstracts are LaTeX between `$...$`. Set `selected: true` to show it on the front page.

To add news, copy a `<tr>` row in the news table of `index.html`.
