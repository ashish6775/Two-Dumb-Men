# Two Dumb Men

A static bike travel journal for `https://twodumbmen.web.app/`. The
display name is provisional. Add ride stories in `public/index.html`
and place trip photos under `public/` when available.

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
