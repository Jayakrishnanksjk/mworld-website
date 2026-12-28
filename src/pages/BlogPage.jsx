import { useState } from 'react'
import Quote from '../components/Quote.jsx'
import { Icon } from '../components/Icons.jsx'
import { blogPosts } from '../data/blog.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const CATEGORIES = ['All', ...new Set(blogPosts.map((p) => p.category))]

export default function BlogPage() {
  const [category, setCategory] = useState('All')

  usePageMeta(
    'Blog & Playbooks — Group Shopping, Billing Sync, WhatsApp & SEO | 1000X',
    'Practical guides on Group Shopping, billing & ERP e-commerce integration, WhatsApp Business + UPI checkouts, and technical SEO for Indian businesses.',
  )

  const list = category === 'All' ? blogPosts : blogPosts.filter((p) => p.category === category)

  return (
    <>
      <section className="border-b border-line bg-surface/65 py-14 lg:py-20">
        <div className="wrap">
          <p className="text-sm font-extrabold tracking-widest text-brand uppercase">1000X Blog &amp; Playbooks</p>
          <h1 className="section-title mt-3 max-w-[16ch]">Playbooks for modern commerce &amp; growth</h1>
          <p className="mt-5 max-w-[54ch] text-xl text-muted">
            Actionable guides from our engineering and product team on Group Shopping, billing &amp; ERP sync, WhatsApp commerce, and high-speed SEO.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`rounded-full border-2 px-5 py-2 text-base font-bold transition ${
                  category === c ? 'border-action bg-action text-white' : 'border-line bg-ink text-text hover:border-brand'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-14 lg:py-20">
        <ul className="grid gap-6 md:grid-cols-2">
          {list.map((post) => (
            <li key={post.slug} className="group flex flex-col justify-between rounded-[26px] border border-line bg-surface p-7 lg:p-9 transition hover:-translate-y-0.5 hover:border-brand">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold">
                  <span className="rounded-full bg-brand/15 px-3 py-1 text-brand">{post.category}</span>
                  <span className="text-muted">{post.date}</span>
                  <span className="text-muted">· {post.readTime}</span>
                </div>
                <h2 className="mt-4 text-[clamp(26px,2.5vw,34px)] leading-snug">
                  <Link href={`/blog/${post.slug}`} className="group-hover:text-brand">{post.title}</Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{post.excerpt}</p>

                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm font-semibold">
                  {post.keyTakeaways.map((k) => (
                    <li key={k} className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                <span className="text-sm font-semibold text-muted">{post.author}</span>
                <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1.5 text-base font-extrabold text-brand">
                  Read full guide
                  <Icon name="arrowRight" className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Quote />
    </>
  )
}
