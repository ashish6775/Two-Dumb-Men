# Two Dumb Men project context

Updated 12 December 2026.

## Website

- This is a separate static website repository for
  `https://twodumbmen.web.app/`. It is not part of the Gulp app or its
  `PROJECT_CONTEXT.md`.
- Firebase Hosting serves the `public/` directory; `firebase.json` targets the
  `twodumbmen` Hosting site.
- The homepage in `public/index.html` is a bike travel journal for two friends.
  Its warm, editorial travel-blog layout is inspired by Hostinger's The
  Wandering Hartleys family travel blog template:
  https://www.hostinger.com/in/templates/website/family/the-wandering-hartleys-family-travel-blog
- The journal copy and story cards currently describe planned/coming-soon
  content. No actual trip stories have been supplied yet.
- The old `public/media/img1.jpeg` photo was removed. The homepage currently
  uses five locally stored, original SVG illustrations as temporary picture
  placeholders. Replace them with approved trip photos when available and
  update their alt text and captions at the same time.
- Google Fonts (DM Sans and Playfair Display) are loaded remotely from the CSS.
  The page still has system/Georgia fallback fonts if those fonts are
  unavailable.

## Current gaps

- No ride dates, destinations, route details, or finished journal entries have
  been provided, so the current text intentionally stays generic.
- The page has not been checked in a browser at mobile and desktop sizes.
- No Hosting deployment was performed.
