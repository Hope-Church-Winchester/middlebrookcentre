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

## Hosting and domain

The site is live at middlebrookcentre.org, served by GitHub Pages from the `main` branch (folder `/ (root)`). The custom domain is set in Settings → Pages, and the `CNAME` file holds it, so don't delete that file.

- The domain's DNS must point at GitHub Pages. For reference, GitHub's records are A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `www` CNAME to `hope-church-winchester.github.io`.
- HTTPS is enforced, and `www.middlebrookcentre.org` redirects to `middlebrookcentre.org`.
- The old Webflow plan ends on 29 March 2027.

## Launch checklist (done)

- [x] GitHub Pages turned on.
- [x] Every page checked at the github.io address, on a phone too.
- [x] Spaces reel added.
- [x] Permissions cleared: hirer logos, testimonials, Matt's photo and wording, people shown in photos and the reel.
- [x] Facts on the About page checked (dates, names, "more than 80 years").
- [x] Privacy and cookies page checked by whoever looks after data protection.
- [x] Sign-off from leaders as needed.
- [x] Domain switched to GitHub Pages.
