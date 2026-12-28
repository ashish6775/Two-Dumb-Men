# Two Dumb Men project context

Updated 13 December 2026.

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
- The first viewport has a centered carousel tile with five highlights.
  Its opening tile uses a full-tile selfie of both riders by the lake. The
  second tile keeps two photos in equal panels, with a thin white divider that
  is vertical on desktop and horizontal on mobile. The other highlights use
  full-tile photos. The split photos sit side by side on desktop and stack on
  mobile. A fixed
  bottom-left “Growing up. Roaming free.” headline and copy overlay every slide.
  Social icons sit at the bottom right. Slides rotate every three seconds, with
  swipe, edge-arrow, and pagination navigation.
  The tile sits below the dark header, spans 97.5% of the viewport width, and
  fills the remaining first-screen height so the next section stays below the
  fold. Automatic motion is paused when the visitor prefers reduced motion. The top
  overlay has The Journal, Destinations, Resources, Our Services, and About Us links, the
  Two Dumb Men wordmark at left, and a Letters from the road link at right.
  The header uses a dark-green background with a white logo and stays fixed
  in that style after scrolling; on mobile, it provides an expandable hamburger
  menu. Navigation buttons gain thin brown borders in the scrolled state. The
  Our Services navigation dropdown links to a reusable service details page for
  each trip-planning and rental option. The selected option is shown as the page
  heading; Rentals also has a nested menu for camera and microphone equipment.
- The browser tab uses `public/favicon.svg`, with the mountain mark from the
  footer rendered as a solid shape in `#24645f`.
- The center circular badge was removed from the carousel slides.
- The first carousel image has the headline “Growing up. Roaming free.” and
  supporting copy about Abhishek and Ashish taking the long way round. It uses
  Barlow Condensed for the uppercase display type, and Lora italic for “free.”
  and the supporting copy. Colored Instagram and YouTube icons sit at the
  lower-right of the second panel without a caption. Instagram uses a thick
  gradient outline icon; YouTube uses its red play icon.
- The section directly below the hero presents Leh, Pangi, Bir Billing, and
  Adi Kailash in a four-card destination grid inspired by the supplied
  reference. The taglines are “High roads & wide skies,” “Winding roads, quiet
  valleys,” “Mountain days & open skies,” and “A journey beyond the familiar.”
  Leh and Pangi use the supplied JPEGs converted to quality-90 WebP at
  `public/media/destination-leh.webp` and `public/media/destination-pangi.webp`.
  Bir Billing uses the supplied WebP directly at
  `public/media/destination-bir-billing.webp`; Adi Kailash uses the supplied
  JPEG converted to quality-90 WebP at
  `public/media/destination-adi-kailash.webp`. All four cards now use supplied
  trip photos. Cards zoom slightly on hover. The image panels are extra tall, with
  smaller number badges, corner arrows, and destination navigation buttons.
  Number badges use bold text.
  Place-name headings use Barlow Condensed weight 600, with smaller Lora
  italic taglines underneath. The destination note reads “Not a checklist. Just places we’ve
  made memories” in Lora italic. Header arrows cycle the card order; the All
  destinations link jumps to the grid. On mobile, the cards scroll horizontally
  in one row and the arrow buttons scroll the row. Other headings use
  Barlow Condensed Bold 700. Emphasized subheading phrases use the `serif-em`
  Lora italic treatment; paragraph copy uses Poppins, matching the Gulp
  website. Uppercase labels and interface text remain DM Sans. The
  destinations section has
  reduced top padding and a tighter heading-to-card gap.
- The first carousel slide's desktop left panel uses
  `public/media/first-carousel-right.webp`; its second panel uses
  `public/media/first-carousel-second.webp`, copied directly from
  `/Users/ashish/Documents/watermarked_img_1186753097197430976_compressed.webp`.
  The old journal and resources sections
  beginning at “Notes from the road” were removed. A new two-column Our Story
  section with Barlow Condensed and Lora italic headings and the supplied
  photo of the two riders now sits between Destinations and the newsletter section;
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
  `https://www.youtube.com/@2dumbmen`. Footer Instagram and YouTube links open
  in a new tab. The carousel's second image also has colored Instagram and
  YouTube icon links at its lower-right corner; these open in a new tab.
- The masthead sits outside the carousel's overflow container so its fixed,
  light-beige scrolled state remains visible over all following sections. Its
  background, shadow, padding, and logo size transition smoothly when the
  header enters the scrolled state; anchor sections account for the fixed
  header height.
- The homepage “Letters from the road” button scrolls to the newsletter signup
  section before the footer, based on the provided reference. The section has
  reduced type and control sizes, increased outer vertical padding, and a
  bordered panel that fits the content and stacks into one column on narrow
  screens. It uses Barlow Condensed for the uppercase headline, Lora italic
  for “Delivered.” and the signoff, Poppins for paragraph copy, and DM Sans
  for labels and controls.
  The form is a front-end preview only; no mailing-list service is connected,
  and submitting it shows a coming-soon message.
- The old `public/media/img1.jpeg` photo was removed. The carousel’s first
  panel uses a quality-90 WebP asset, and the second panel uses the supplied
  WebP directly.
  The full-slide dark overlay was removed; a subtle dark gradient is limited
  to the first image panel to keep its headline legible.
  The Our Story section uses `public/media/story-two-dumb-men.webp`, converted
  at quality 90 from `/Users/ashish/Documents/Two Dumbs.jpeg`. Ride, hill,
  bike, chai, and map SVG assets remain in `public/media/`; chai and map are
  currently unused.
- Poppins is self-hosted in `public/fonts/` with regular (400), semibold (600),
  and bold (700) weights and its OFL license. Barlow Condensed (600, 700),
  DM Sans (400–700), and Lora italic (400) load from Google Fonts. Paragraph
  copy uses Poppins; uppercase labels and interface text use DM Sans; headings
  use Barlow Condensed; emphasized phrases use Lora italic. System fonts are
  fallbacks if remote fonts are unavailable. The wordmark and header links use
  weight 700.

## Current gaps

- Destination names are set, but no ride dates, route details, or finished
  journal entries have been provided, so the rest of the trip copy stays
  generic.
- Newsletter signup is only a front-end preview and needs a mailing-list
  provider and privacy details before collecting addresses.
- The header’s About Us link scrolls to the story section. The Journal
  and Resources links still point to sections that were removed.
- The latest carousel and destinations layout have not been visually checked
  in a browser at mobile and desktop sizes.
