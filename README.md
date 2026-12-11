# Middle Brook Centre website

The venue-hire website for the Middle Brook Centre, Middle Brook Street, Winchester, run by Hope Church Winchester. It replaces the old Webflow site at middlebrookcentre.org.

It's a plain static site: HTML, one stylesheet and one small script. There's no build step and nothing to install. It's hosted on GitHub Pages.

## Pages

| Address | File |
|---|---|
| `/` Home | `index.html` |
| `/rooms/` Rooms and prices | `rooms/index.html` |
| `/about/` About | `about/index.html` |
| `/privacy/` Privacy and cookies | `privacy/index.html` |
| Page not found | `404.html` |

Old Webflow addresses send visitors to the new pages: `/pricing/` goes to Rooms and prices, `/contact-us/` to the contact section on Home and `/about-us/` to About.

## Where things live

- `assets/css/site.css`: fonts, shared styles, the logo strip and the video. Most layout is written inline in each page.
- `assets/js/site.js`: the copyright year and the video's play and pause. The site works without it.
- `assets/js/consent.js`: the cookie banner and Google Analytics (GA4 property `G-LPNHEMQH9F`). Analytics loads only after a visitor accepts, and only on middlebrookcentre.org, so visits to the github.io preview aren't counted. The footer's "Cookie settings" reopens the banner.
- `assets/img/`: photos, illustrations, logos and the share image (`share.jpg`, shown when a link is shared).
- `assets/fonts/`: Archivo and Plus Jakarta Sans, hosted here so no visitor data goes to Google. Both use the SIL Open Font Licence (the `-OFL.txt` files).
- `assets/video/spaces-reel.mp4`: the 20-second spaces reel on the Home page (no sound; best exported at 1920×1080). Its still is `assets/img/spaces-reel-poster.webp`. To replace it, export a new MP4 and keep the same file name.
- `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`: the MB icon.
- `robots.txt`, `sitemap.xml`: for search engines.
- `llms.txt`: a plain-text summary of the venue, rooms, prices and booking for AI search tools. Update it when prices or facts change.
- Each page has a description, share image (`assets/img/share*.jpg`, 1200 × 630) and structured data for Google in its `<head>`. Update those too if a page changes a lot.

## Making a change

Edit the HTML file on GitHub (the pencil icon) and commit. GitHub Pages republishes within a minute or two. Each page has its own header and footer, so a change to either needs making in all three pages.

## Before switching the domain

- [ ] Turn on GitHub Pages: Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
- [ ] Check every page at the github.io address, on a phone too.
- [x] Spaces reel added.
- [ ] Permissions cleared: hirer logos, testimonials, Matt's photo and wording, people shown in photos and the reel.
- [ ] Facts on the About page checked (dates, names, "more than 70 years").
- [ ] Privacy and cookies page checked by whoever looks after data protection.
- [ ] Sign-off from leaders as needed.

## Switching the domain (last step)

1. In Settings → Pages, enter `middlebrookcentre.org` as the custom domain. GitHub adds a `CNAME` file.
2. With whoever manages the domain, point its DNS at GitHub Pages: A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `www` CNAME to `hope-church-winchester.github.io`.
3. Once GitHub shows the domain as verified, tick Enforce HTTPS.
4. Keep the Webflow site until the new one is live and working. The Webflow plan ends on 29 March 2027.
