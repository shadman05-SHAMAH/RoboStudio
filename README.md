# Robostudio — AI Systems & Web Engineering

A responsive editorial agency site built with semantic HTML, CSS custom properties, and a small vanilla JavaScript layer.

## Run locally

Open `index.html` in a browser or serve this folder with any static file server. The hero media is served from `assets/hero-robot-loop.mp4`; the supplied clip is included there. If the video cannot load, a canvas illustration provides a designed fallback.

## Hero media

Replace `assets/hero-robot-loop.mp4` with a muted, landscape H.264 MP4 for the hero loop. Keep the same filename, or update the `<source>` in `index.html`. Update `assets/hero-poster.svg` if you want a matching poster image.

## Contact

The scoping form validates the fields and opens a prefilled email to `engineering@robostudio.studio`. Replace this address with the agency's working inbox before launch.

## UI ratings

The “Rate this UI” widget stores scores, selected tags, and an optional note in browser `localStorage` under `robostudio-ui-ratings-v1`. Its small `ratingRepository` interface is async so a `/api/ratings` adapter can replace local storage without changing the widget.
