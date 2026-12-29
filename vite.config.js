import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The live address, used for Google and for shared links. Copies on other
// addresses point back here. Change it if the domain changes.
const host = process.env.SITE_URL ?? '1000x.dms.family'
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
      // The two typefaces the first screen needs, fetched before the styles ask for them.
      const fonts = Object.keys(bundle)
        .filter((f) => /sofia-sans(-semi-condensed)?-latin-wght-normal.*woff2$/.test(f))
        .map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />\n    `)
        .join('')
      const template = String(home.source).replace('<meta property="og:type"', () => `${fonts}<meta property="og:type"`).replaceAll('content="/share.png"', `content="${site}/share.png"`)
      // The host serves each page from its own folder, so addresses end with a slash.
      const address = (path) => `${site}/${path ? `${path}/` : ''}`
      const addressTags = (path) => `<link rel="canonical" href="${address(path)}" />\n    <meta property="og:url" content="${address(path)}" />\n  </head>`
      const json = (data) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replaceAll('<', '\\u003c')}</script>\n  </head>`
      const crumbs = (...steps) => json({ '@type': 'BreadcrumbList', itemListElement: steps.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: address(path) })) })
      /** Tells search engines what a service, project or article page is about. */
      const about = ({ path, title, text }) => {
        const [section] = path.split('/')
        const provider = { '@type': 'Organization', name: '1000X', url: address('') }
        const page = { name: title, description: text, url: address(path) }
        if (!path.includes('/')) return []
        if (section === 'solutions') return [json({ '@type': 'Service', serviceType: title, ...page, provider, areaServed: 'IN' }), crumbs(['Services', 'solutions'], [title, path])]
        if (section === 'work') return [json({ '@type': 'CreativeWork', ...page, creator: provider }), crumbs(['Our work', 'work'], [title, path])]
        return [json({ '@type': 'Article', headline: title, ...page, author: provider }), crumbs(['Blog', 'blog'], [title, path])]
      }
      home.source = template.replace('</head>', () => addressTags(''))
      const files = Object.values(bundle)
      const chunk = (name) => files.find((f) => f.type === 'chunk' && f.name === name)
      const image = (path) => files.find((f) => f.originalFileNames?.some((n) => n.endsWith(`assets/work/${path}.webp`)))?.fileName
      const projects = readFileSync(new URL('./src/data/projects.js', import.meta.url), 'utf8')
      /** The first picture on a project's page: its website, or the app's home screen. */
      const mainPicture = (slug) => {
        const block = projects.split(/\n  \{/).find((b) => b.includes(`slug: '${slug}'`)) ?? ''
        const name = block.match(/web: \{ src: (\w+)/)?.[1] ?? [...block.matchAll(/src: (\w+)/g)][1]?.[1]
        const path = projects.match(new RegExp(`import ${name} from '../assets/work/([\\w-]+)\\.webp'`))?.[1]
        if (!path) return ''
        const small = image(`small/${path}`)
        const app = !path.endsWith('-web')
        return `<link rel="preload" as="image" href="/${image(path)}"${small ? ` imagesrcset="/${small} ${app ? '300w' : '720w'}, /${image(path)} ${app ? '540w' : '1280w'}" imagesizes="${app ? '(min-width: 1024px) 350px, 30vw' : '92vw'}"` : ''} />\n    `
      }
      const solutionSource = readFileSync(new URL('./src/data/solutions.js', import.meta.url), 'utf8')
      /** Fetches a page's own script and first picture together with the main script, not after it. */
      const early = (path) => {
        const [section, slug] = path.split('/')
        const name = { work: slug ? 'ProjectDetailPage' : 'WorkPage', solutions: slug ? 'SolutionDetailPage' : 'SolutionsPage', blog: slug ? 'BlogPostPage' : 'BlogPage' }[section]
        const page = name && chunk(name)
        if (!page) return ''
        const scripts = [page.fileName, ...page.imports.filter((i) => !bundle[i]?.isEntry)].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />\n    `).join('')
        const project = section === 'work' ? (slug ?? 'grabzo') : slug && solutionSource.split(/\n  \{/).find((b) => b.includes(`slug: '${slug}'`))?.match(/\n    project: '([^']+)'/)?.[1]
        return scripts + (project ? mainPicture(project) : '')
      }
      const list = [
        { path: 'work', title: 'Our work', text: 'Apps and websites we have built, and design concepts for hotels, shops, jewellers and restaurants.' },
        { path: 'solutions', title: 'Services', text: 'Website design, online stores, mobile apps, custom software and UI/UX design, for growing businesses, established companies and startups.' },
        { path: 'pricing', title: 'Pricing', text: 'What a business website costs and everything you get with it: design, hosting, a blog, a QR code and support.' },
        { path: 'quote', title: 'Start a project', text: 'Tell us what you want to build and we’ll reply with our questions, then a plan and a price.' },
        { path: 'templates', title: 'Website templates', text: 'Ready website designs you can try, then finish live with our developer.' },
        { path: 'book', title: 'Book a live build session', text: 'Pick a website template, choose a free day and build your website live with our developer.' },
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
          source: about(page)
            .reduce((html, tag) => html.replace('</head>', () => tag), template)
            .replace('</head>', () => early(page.path) + addressTags(page.path))
            .replace(/<title>[^<]*/, () => `<title>${title}`)
            .replace(/(name="description" content=")[^"]*/, (_m, a) => a + text)
            .replace(/(property="og:title" content=")[^"]*/, (_m, a) => a + title)
            .replace(/(property="og:description" content=")[^"]*/, (_m, a) => a + text),
        })
      }
      const urls = ['', ...list.map((p) => p.path)].map((p) => `  <url><loc>${address(p)}</loc></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pages()],
})
