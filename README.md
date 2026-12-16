# William's real estate website

Plain HTML and CSS, no build step and no database, so there's nothing like a WordPress login to hack.
Edit the `.html` files directly, the same way as the No Limit Games site.

## Before launch: fill in the placeholders

Every placeholder shows on the page with a yellow highlight. Find them all with:

    grep -rn 'placeholder\|YOURDOMAIN\|YOUR_FORM_ID\|555' --include=*.html --include=*.xml --include=*.txt .

| Placeholder | What to put |
|---|---|
| `William [Last Name]` | Your full name as licensed |
| `DRE #[License Number]` | Your California DRE license number (required on your website) |
| `[Brokerage Name]`, `Broker DRE #[Number]` | Your broker's name and license number (ask your broker for their exact required wording) |
| `(555) 555-5555`, `tel:+15555555555` | Your phone number |
| `you@yourdomain.com` | Your email |
| Domain | Set to williambre.com (`CNAME`, `sitemap.xml`, `robots.txt`, canonical tags) |
| `YOUR_FORM_ID` | Your Formspree form ID (see below) |
| Headshot boxes | Add `assets/headshot.jpg` and swap the `.headshot` div for an `<img>` |
| Bio text and county "local insight" text | Your own words. Original local writing is what ranks on Google |

## Lead forms (Formspree, free to start)

1. Create a free account at formspree.io and create one form.
2. Replace `YOUR_FORM_ID` in every page with the form's ID (find and replace all).
3. Turn on email notifications. Every form submission arrives in your inbox with a `lead_type` of buyer, seller or general.

The free plan covers 50 submissions a month. Upgrade or switch to the IDX Broker CRM once leads grow.

## Hosting

- **Cloudflare Pages or Netlify (free):** connect this repo, no build command, output folder `/`. Works with a private repo.
- **GitHub Pages:** works too, but needs the repo to be public (or a paid GitHub plan for a private repo).

Then point your domain at the host and add the `CNAME` file if using GitHub Pages.

## In January: connect the MLS (IDX Broker)

1. Get CRMLS access through TIGAR and your broker's IDX approval.
2. Sign up for IDX Broker Engage and set it up on `homes.williambre.com`, styled with these colors (navy `#14233a`, gold `#b8894a`).
3. Replace the dashed "listings are being connected" boxes (marked `<!-- IDX: ... -->`) with IDX Broker widgets or links.
4. Add the CRMLS disclaimer and logo IDX Broker gives you to the footer.

## After launch

- Submit `sitemap.xml` in Google Search Console.
- Set up your Google Business Profile and link it to the site.
- Write a few paragraphs of your own on each county page, then add city pages for the towns you work most.
