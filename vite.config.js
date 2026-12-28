import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The live address. Vercel fills this in, and it follows along when a new
// domain is made the main one. Elsewhere, set SITE_URL before building.
const host = process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'mworld-website.vercel.app'
const site = `https://${host.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

/** Reads slug, title and description out of a data file. */
function entries(file, path, title, text) {
  const source = readFileSync(new URL(`./src/data/${file}`, import.meta.url), 'utf8')
  const pick = (block, key) => block.match(new RegExp(`\\n    ${key}: '([^']*)'`))?.[1]
  return source
    .split(/\n  \{/)
    .slice(1)
    .map((block) => ({ path: `${path}/${pick(block, 'slug')}`, title: pick(block, title), text: pick(block, text) }))
    .filter((e) => e.title && e.text)
}

/**
 * WhatsApp and Google read a page before its scripts run, so every page gets
 * its own HTML file with the right title and description. Also writes
 * sitemap.xml and robots.txt.
 */
function pages() {
  return {
    name: 'pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const home = bundle['index.html']
      home.source = String(home.source).replaceAll('content="/share.png"', `content="${site}/share.png"`)
      const list = [
        { path: 'work', title: 'Our work', text: 'Apps and websites we have built, and website designs for hotels, shops, jewellers and restaurants.' },
        { path: 'solutions', title: 'What we build', text: 'Websites, online stores and mobile apps, with group shopping, delivery, payments and billing when you need them.' },
        { path: 'pricing', title: 'Pricing', text: 'What a business website costs and everything you get with it: design, hosting, a blog, a QR code and support.' },
        { path: 'quote', title: 'Get a quote', text: 'Tell us what you want to build and we’ll reply with a price and a plan.' },
        { path: 'blog', title: 'Blog', text: 'Short guides on selling online, WhatsApp orders, billing and being found on Google.' },
        { path: 'privacy', title: 'Privacy', text: 'How we use and protect the details you share with us.' },
        { path: 'terms', title: 'Terms and conditions', text: 'The terms for using this website and our services.' },
        { path: 'refund', title: 'Cancellations and refunds', text: 'How cancellations and refunds work.' },
        ...entries('projects.js', 'work', 'name', 'text'),
        ...entries('solutions.js', 'solutions', 'name', 'summary'),
        ...entries('blog.js', 'blog', 'title', 'excerpt'),
      ]
      for (const page of list) {
        const title = escape(`${page.title} | 1000X`)
        const text = escape(page.text)
        this.emitFile({
          type: 'asset',
          fileName: `${page.path}/index.html`,
          source: home.source
            .replace(/<title>[^<]*/, () => `<title>${title}`)
            .replace(/(name="description" content=")[^"]*/, (_m, a) => a + text)
            .replace(/(property="og:title" content=")[^"]*/, (_m, a) => a + title)
            .replace(/(property="og:description" content=")[^"]*/, (_m, a) => a + text),
        })
      }
      const urls = ['', ...list.map((p) => p.path)].map((p) => `  <url><loc>${site}/${p}</loc></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pages()],
})
