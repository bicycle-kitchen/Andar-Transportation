# Andar Transportation website

Website for Andar Transportation, a veteran-owned non-emergency medical
transportation (NEMT) provider run by Angel. Serves Murrieta, Temecula, Menifee,
Wildomar, and Lake Elsinore (Southwest Riverside County).

- **Wheelchair-accessible rides are the specialty**, but Andar also gives rides to
  people who don't use a wheelchair (walkers, canes, no aid). Never describe the
  service as wheelchair-only. No stretcher or emergency service.
- Medical rides (NEMT) are the focus, but Andar also gives **personal rides**:
  shopping and errands, special events, airports, other outings.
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
  destination), `src/content/faq.yml`, and `src/content/rates.yml` (private-pay
  prices, from Angel's rate sheet PDF; feeds /rates and the "from $X" lines on
  the home and Our Rides cards). The FAQ cost answer repeats the starting prices
  in plain text, so update it too when rates change.
- Request form: `src/pages/request-a-ride.astro`. Requests are emailed to Angel
  (andar.transportation@gmail.com) through Web3Forms. The key is
  `web3forms_access_key` in `settings.yml`; while it's empty, submitting shows a
  "please call us" message and sends nothing. Field names are plain-English labels
  ("Pickup address", "Destination", "Trip purpose") because they appear as-is in the emails; the show/hide rules
  (`data-show-when`) and the script use those same names.
- Layout inspiration: driveavi.com (structure only; all copy is original).

## Git

Commits in this repo use the identity "Andar Transportation"
<noreply@andartransportation.com> (set in this repo's git config). Never commit
with a personal email.

## Colors (from the logo)

Navy #142A50 · logo blue #3286C0 (large text/icons only) · light blue #51B4DB
(decoration only) · button/link blue #1D6AA5 · body text #2F3B52 · tint #EAF5FB.

## Open items

- The phone number in `settings.yml` is a placeholder.
- Ride requests include addresses and appointment info. Neither Web3Forms nor a
  free Gmail account is HIPAA-covered; if Andar bills insurance/Medi-Cal, consider
  Bambi's request form or a HIPAA-covered service instead.
- Angel still needs to verify the service details the site describes.
- Domain is at GoDaddy. Don't touch DNS or email records without asking.
