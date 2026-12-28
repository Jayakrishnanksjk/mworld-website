import Button from './Button.jsx'
import { blogPosts } from '../data/blog.js'
import { Icon } from './Icons.jsx'
import { Link } from '../hooks/useRouter.jsx'

/** SEO Blog & Engineering Guides preview on the landing page. */
export default function BlogPreview() {
  return (
    <section className="wrap pt-[clamp(64px,8vw,120px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">Blog &amp; Playbooks</p>
          <h2 className="section-title mt-3 max-w-[16ch]">Insights on commerce, SEO &amp; billing sync</h2>
        </div>
        <Link href="/blog" className="inline-flex items-center gap-2 rounded-full border-2 border-line bg-surface px-5 py-2.5 text-base font-bold transition hover:border-brand">
          Read all articles
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {blogPosts.map((post) => (
          <li key={post.slug} className="group flex flex-col justify-between rounded-[24px] border border-line bg-surface p-6 transition hover:-translate-y-0.5 hover:border-brand">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                <span className="rounded-full bg-brand/15 px-3 py-1 text-brand">{post.category}</span>
                <span className="text-muted">{post.readTime}</span>
              </div>
              <h3 className="mt-4 text-2xl leading-snug">
                <Link href={`/blog/${post.slug}`} className="transition group-hover:text-brand">
                  {post.title}
                </Link>
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{post.excerpt}</p>
            </div>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-brand"
            >
              Read guide
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col justify-between gap-4 rounded-[24px] border border-line bg-surface p-6 sm:flex-row sm:items-center sm:px-8">
        <p className="text-lg font-bold">
          Every 1000X website ships with a <span className="text-brand">built-in SEO blog</span> so you can publish offers and articles anytime.
        </p>
        <Button href="/quote?topic=Business%20website" variant="primary" className="min-h-12 shrink-0 px-5 text-base">
          Get an SEO-ready site
          <Icon name="arrowRight" className="size-4" />
        </Button>
      </div>
    </section>
  )
}
