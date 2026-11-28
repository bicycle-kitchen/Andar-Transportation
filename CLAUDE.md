# Andar Transportation website

Website for Andar Transportation, a veteran-owned non-emergency medical
transportation (NEMT) provider run by Angel. Serves Murrieta, Temecula, Menifee,
Wildomar, and Lake Elsinore (Southwest Riverside County).

- **Wheelchair-accessible rides are the specialty**, but Andar also gives rides to
  people who don't use a wheelchair (walkers, canes, no aid). Never describe the
  service as wheelchair-only. No stretcher or emergency service.
- The call to action is **"Request a Ride"**, never "Book a Ride": every request
  is confirmed by Angel before it's booked.
- No careers page.
- Many riders are older adults: keep text large (18px root, ~19px body) and copy short.

## Stack

- Astro, static output, no client framework. Preview on port 4322.
- Hosted on Cloudflare (Workers static assets, `wrangler.jsonc`), deployed from
  GitHub, same setup as the Bicycle Kitchen site. `main` is the live site;
  `preview` builds a separate test copy.
- Editable content: `src/content/settings.yml` (phone, email, cities, form
  destination) and `src/content/faq.yml`.
- Request form: `src/pages/request-a-ride.astro`. Where it sends is set by
  `request_form_action` in `settings.yml`. While that's empty, submitting shows a
  "please call us" message and sends nothing.
- Layout inspiration: driveavi.com (structure only; all copy is original).

## Git

Commits in this repo use the identity "Andar Transportation"
<noreply@andartransportation.com> (set in this repo's git config). Never commit
with a personal email.

## Colors (from the logo)

Navy #142A50 · logo blue #3286C0 (large text/icons only) · light blue #51B4DB
(decoration only) · button/link blue #1D6AA5 · body text #2F3B52 · tint #EAF5FB.

## Open items

- Phone and email in `settings.yml` are placeholders.
- The request form has no destination yet. Ride requests include addresses and
  appointment info (health information), so prefer Bambi's embeddable request
  form (Andar dispatches in Bambi) or a HIPAA-covered form service.
- Angel still needs to verify the service details the site describes.
- Domain is at GoDaddy. Don't touch DNS or email records without asking.
