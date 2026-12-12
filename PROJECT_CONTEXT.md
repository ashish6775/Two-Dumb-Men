# Two Dumb Men project context

Updated 12 December 2026.

## Website

- Canonical local checkout: `/Users/ashish/Documents/Two-Dumb-Men`.
- This is a separate static website repository for
  `https://twodumbmen.web.app/`. It is not part of the Gulp app or its
  `PROJECT_CONTEXT.md`.
- Firebase Hosting serves the `public/` directory; `firebase.json` targets the
  `twodumbmen` Hosting site.
- The production site was deployed from commit `42fc98f` on 12 December 2026:
  `https://twodumbmen.web.app/`.
- The homepage in `public/index.html` is a bike travel journal for two friends.
  Its warm, editorial travel-blog layout is inspired by Hostinger's The
  Wandering Hartleys family travel blog template:
  https://www.hostinger.com/in/templates/website/family/the-wandering-hartleys-family-travel-blog
- The first viewport is a full-screen, three-slide carousel. It advances every
  ten seconds. The three pagination dots are centered along the bottom; users
  can choose a slide with a dot or swipe/drag horizontally. Automatic motion is
  paused when the visitor prefers reduced motion. The top overlay has The
  Journal, Destinations, Our Story, and Resources links, the Two Dumb Men
  wordmark at left, and a Letters from the road link at right.
- The upper-left header wordmark is the supplied transparent PNG at
  `public/media/two-dumb-men-header-logo.png`.
- The center circular badge was removed from the carousel slides.
- The left-side hero headings, descriptions, and CTA buttons have been removed
  from each carousel slide. Slide captions remain at the lower right.
- The section directly below the hero presents Portugal, Morocco, Italy, and
  Slovenia in a four-card destination grid inspired by the supplied reference.
  All four cards share the same local `ride-placeholder.svg` illustration and
  zoom slightly on hover. The image panels are extra tall, with
  smaller number badges, corner arrows, and destination navigation buttons.
  Number badges use bold text.
  Place-name headings use Barlow Condensed weight 600, with smaller Lora
  italic taglines underneath. The destination note reads “Not a checklist. Just places we’ve
  made memories” in Lora italic. Header arrows cycle the card order; the All
  destinations link jumps to the grid. Other headings use
  Barlow Condensed Bold 700. Emphasized subheading phrases use the `serif-em`
  Lora italic treatment; paragraph copy uses Poppins, matching the Gulp
  website. Uppercase labels and interface text remain DM Sans. The
  destinations section has
  reduced top padding and a tighter heading-to-card gap.
- The three carousel illustrations are `ride-placeholder.svg`,
  `hills-placeholder.svg`, and `bikes-placeholder.svg`. They are original SVG
  dummy artwork, not photographs. The old journal and resources sections
  beginning at “Notes from the road” were removed. A new two-column Our Story
  section with Barlow Condensed and Lora italic headings and the shared bike
  placeholder image now sits between Destinations and the newsletter section;
  its signature reads “Abhishek & Ashish.”
  The homepage ends with the newsletter section and closing footer.
- The homepage footer follows the supplied dark editorial reference, adapted
  with a Two Dumb Men Barlow Condensed wordmark, Lora italic taglines, and a
  small inline mountain mark. Its final line is “A little less stuff. A little
  more world. A whole lot of together.” Home, Destinations, Letters, Email us,
  Instagram, and YouTube links have icons above their labels. Home scrolls to
  the carousel at the top. Contact email:
  `twodumbmen@gmail.com`; Instagram:
  `https://www.instagram.com/twodumbmen`; YouTube:
  `https://www.youtube.com/@2dumbmen`.
- The homepage “Letters from the road” button scrolls to the newsletter signup
  section before the footer, based on the provided reference. The section has
  reduced type and control sizes, increased outer vertical padding, and a
  bordered panel that fits the content and stacks into one column on narrow
  screens. It uses Barlow Condensed for the uppercase headline, Lora italic
  for “Delivered.” and the signoff, Poppins for paragraph copy, and DM Sans
  for labels and controls.
  The form is a front-end preview only; no mailing-list service is connected,
  and submitting it shows a coming-soon message.
- The old `public/media/img1.jpeg` photo was removed. The homepage currently
  uses original SVG ride, hill, and touring-bike illustrations as temporary
  picture placeholders; the ride art is reused for each destination. The chai
  and map SVG assets remain in `public/media/` but are currently unused.
  Replace the live placeholders with approved trip photos when available and
  update their alt text and captions at the same time.
- Poppins is self-hosted in `public/fonts/` with regular (400), semibold (600),
  and bold (700) weights and its OFL license. Barlow Condensed (600, 700),
  DM Sans (400–700), and Lora italic (400) load from Google Fonts. Paragraph
  copy uses Poppins; uppercase labels and interface text use DM Sans; headings
  use Barlow Condensed; emphasized phrases use Lora italic. System fonts are
  fallbacks if remote fonts are unavailable. The wordmark and header links use
  weight 700.

## Current gaps

- No ride dates, destinations, route details, or finished journal entries have
  been provided, so the current text intentionally stays generic.
- Newsletter signup is only a front-end preview and needs a mailing-list
  provider and privacy details before collecting addresses.
- The header’s Our Story link now scrolls to the new story section. The Journal
  and Resources links still point to sections that were removed.
- The latest carousel and destinations layout have not been checked in a
  browser at mobile and desktop sizes.
