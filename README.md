# Dang Khoa Le, personal academic website

A single-page static site (plain HTML and CSS, no build step).

## Structure

```
index.html            Home page (all main sections)
news.html             News page
assets/css/style.css  Styles
assets/js/main.js     Mobile menu and footer year
images/profile.jpg    Profile photo
files/                Put cv.pdf here
```

## Sections

Header and navigation, About (hero), Research, Talks, Profile (experience and education),
Publications, Contact. News is on its own page (news.html).

Text in `[square brackets]` is a placeholder to fill in.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Status

Not published yet. GitHub Pages is not enabled, and the page carries a `noindex` tag.
Remove that tag when the site is ready to launch.
