# 1000X website

Portfolio site for 1000X. Vite, React, Tailwind CSS, GSAP (animation) and Lenis (smooth scrolling).

## Run it

Needs Node 20.19+ or 22.12+.

```
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Edit it

| To change | Open |
| --- | --- |
| Phone, WhatsApp, email, services, quote form options | `src/data/site.js` |
| Website price, the offer and its last day, the three price cards, what is included, steps, questions | `src/data/offer.js` |
| Customer reviews (hidden until there is one) | `src/data/reviews.js` |
| Services and their pages | `src/data/solutions.js` |
| Blog articles | `src/data/blog.js` |
| Portfolio projects and the opening screen | `src/data/projects.js` |
| Project screenshots (desktop 1280 x 800, one or more phone screens) | `src/assets/work/` |
| The build animation in "What we build" | `src/components/buildParts.js`, `buildTimeline.js` |
| Colours and fonts | `src/index.css` (`@theme`) |
| Page title and search description | `index.html` |
| Logo | `src/data/logoPaths.js`, `public/favicon.svg` |

## Design concepts

Landing pages designed for clients live in `public/concepts/<client>/`. Each is a
self-contained page (HTML, images, fonts) that can be handed over or hosted on its own.

## Quote form

"Send on WhatsApp" opens a chat with `whatsapp` (in `src/data/site.js`) with the
request typed in. The second button sends the request by email:

Set `quoteEndpoint` in `src/data/site.js` to a URL that accepts a JSON POST
(your own API or a form service). Fields sent: `type`, `name`, `company`,
`email`, `phone`, `details`. Any 2xx reply counts as sent.

While `quoteEndpoint` is empty, it opens the visitor's email app with
the request filled in, addressed to `email`. Validate and rate-limit on the server.

## Publish it

`npm run build` creates a `dist` folder. Upload its contents to the root of your domain on any static host.

The build also writes one HTML file per page (so links shared on WhatsApp show the
right title), `sitemap.xml` and `robots.txt`. They use the project's main domain on
Vercel. On another host, set `SITE_URL` before building.
