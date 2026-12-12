# Two Dumb Men

A static bike travel journal for `https://twodumbmen.web.app/`. The homepage
uses a warm, editorial travel-blog layout inspired by Hostinger's The Wandering
Hartleys family travel template. It currently uses original SVG illustrations
as temporary image placeholders; no trip photographs are included. Update the
placeholder captions and story copy in `public/index.html` as real ride stories
are ready.

See `PROJECT_CONTEXT.md` for this site's ongoing handover. It is maintained
separately from the Gulp project context.

Preview by serving `public/` with any static HTTP server, for example
`python3 -m http.server --directory public 8000`.

## Firebase Hosting

Run these commands from this directory after authenticating with the Firebase
CLI and selecting the project that already contains the `twodumbmen` Hosting
site. In a fresh clone, select the project locally with
`firebase use <project-id-or-alias>`; the local project configuration is not
committed to this repository.

```sh
firebase hosting:sites:list
firebase deploy --only hosting
```

The Firebase config in this directory points to the `twodumbmen` site.
