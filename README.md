# ubaidht.github.io

Personal website of Ubaid Tantary. Plain HTML, CSS and a little JavaScript, served by GitHub Pages.

- `index.html` about, news and selected publications
- `publications.html`, `cv.html`, `teaching.html`, `photos.html`
- `style.css` layout and colours (light and dark)
- `site.js` the publication list and the photo gallery
- `photos/` the photos shown on the photos page
- `profile.jpg` photo. Until this file exists the site uses the photo from the PMU faculty page, and shows initials if neither loads.

To add a paper, copy an entry at the top of `PUBS` in `site.js` and edit it.
Titles and abstracts are LaTeX between `$...$`. Set `selected: true` to show it on the front page.

To add news, copy a `<tr>` row in the news table of `index.html`.

To add a photo, open the `photos` folder on GitHub, choose Add file, then Upload files.
The file name becomes the caption, so `Florence 2023.jpg` shows as "Florence 2023".
Photos with the latest year in the name come first. Phone photos load faster if you
shrink them to about 2000 pixels wide before uploading.
