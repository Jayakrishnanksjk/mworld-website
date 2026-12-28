import Button from '../components/Button.jsx'
import Quote from '../components/Quote.jsx'
import { Icon } from '../components/Icons.jsx'
import { blogPosts, getBlogPostBySlug } from '../data/blog.js'
import { getSolutionBySlug } from '../data/solutions.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

export default function BlogPostPage({ slug }) {
  const post = getBlogPostBySlug(slug) ?? blogPosts[0]
  const related = getSolutionBySlug(post.relatedSolution)
  const morePosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  usePageMeta(`${post.title} | 1000X Blog`, post.excerpt)

  return (
    <>
      <article className="wrap py-12 lg:py-18">
        <div className="mx-auto max-w-[820px]">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-extrabold text-brand hover:underline">
            <Icon name="arrowLeft" className="size-4" />
            Back to all articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-bold text-muted">
            <span className="rounded-full bg-brand/15 px-3.5 py-1 text-brand">{post.category}</span>
            <span>{post.date}</span>
            <span>· {post.readTime}</span>
            <span>· By {post.author}</span>
          </div>

          <h1 className="mt-5 text-[clamp(38px,5vw,64px)] leading-[1.02]">{post.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-muted">{post.excerpt}</p>

          {/* Key takeaways box */}
          <div className="mt-8 rounded-[24px] border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-xl text-brand">Key takeaways</h2>
            <ul className="mt-4 grid gap-3">
              {post.keyTakeaways.map((k) => (
                <li key={k} className="flex items-start gap-3 text-base font-semibold">
                  <Icon name="check" className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article sections */}
          <div className="mt-10 space-y-9">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-[clamp(26px,3vw,36px)] leading-tight">{sec.heading}</h2>
                <p className="mt-3 text-[19px] leading-relaxed text-muted">{sec.body}</p>
              </section>
            ))}
          </div>

          {/* Related solution CTA card */}
          {related && (
            <div className="mt-12 rounded-[26px] bg-brand p-7 text-white sm:p-9">
              <p className="text-xs font-extrabold tracking-widest uppercase opacity-85">Related 1000X Solution</p>
              <h2 className="mt-2 text-3xl">{related.name}</h2>
              <p className="mt-2.5 max-w-[54ch] text-lg opacity-90">{related.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`/solutions/${related.slug}`} variant="invert">
                  Explore {related.shortName}
                  <Icon name="arrowRight" className="size-4" />
                </Button>
                <Button href={`/quote?topic=${encodeURIComponent(related.shortName)}`}>Get a quote</Button>
              </div>
            </div>
          )}

          {/* Read next */}
          <div className="mt-14 border-t border-line pt-10">
            <h2 className="text-2xl">Read next</h2>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2">
              {morePosts.map((p) => (
                <li key={p.slug} className="rounded-[20px] border border-line bg-surface p-6 transition hover:border-brand">
                  <span className="text-xs font-extrabold text-brand">{p.category}</span>
                  <h3 className="mt-2 text-xl leading-snug">
                    <Link href={`/blog/${p.slug}`} className="hover:text-brand">{p.title}</Link>
                  </h3>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <Quote />
    </>
  )
}
