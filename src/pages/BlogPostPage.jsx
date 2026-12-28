import NotFoundPage from './NotFoundPage.jsx'
import Button from '../components/Button.jsx'
import { blogPosts, getBlogPostBySlug } from '../data/blog.js'
import { getSolutionBySlug } from '../data/solutions.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

export default function BlogPostPage({ slug }) {
  const post = getBlogPostBySlug(slug)
  return post ? <Post post={post} /> : <NotFoundPage />
}

function Post({ post }) {
  const related = getSolutionBySlug(post.relatedSolution)
  const more = blogPosts.filter((p) => p !== post)
  usePageMeta(`${post.title} | 1000X`, post.excerpt)

  return (
    <div className="wrap">
      <article className="mx-auto max-w-[760px] pt-[clamp(40px,5vw,72px)]">
        <h1 className="text-[clamp(44px,6vw,80px)]">{post.title}</h1>
        <p className="mt-5 text-muted">{post.date}</p>
        <p className="mt-7 text-[clamp(22px,2vw,27px)] leading-snug font-bold">{post.excerpt}</p>
        {post.sections.map((s) => (
          <section key={s.heading} className="mt-11">
            <h2 className="text-[clamp(28px,2.8vw,38px)]">{s.heading}</h2>
            <p className="mt-4 text-[20px] leading-[1.65]">{s.body}</p>
          </section>
        ))}
        {related && (
          <aside className="mt-14 rounded-[28px] bg-surface p-[clamp(24px,3.4vw,40px)]">
            <h2 className="text-[clamp(28px,2.8vw,38px)]">{related.name}</h2>
            <p className="mt-3 text-[19px] leading-normal text-muted">{related.tagline}</p>
            <Button href={`/solutions/${related.slug}`} variant="primary" className="mt-6 min-h-[52px] px-6">See how it works</Button>
          </aside>
        )}
      </article>
      <nav aria-label="More articles" className="mx-auto mt-16 max-w-[760px]">
        <h2 className="text-[26px]">More articles</h2>
        <ul className="mt-4 border-t border-line">
          {more.map((p) => (
            <li key={p.slug} className="border-b border-line"><Link href={`/blog/${p.slug}`} className="block py-4 text-[21px] leading-snug font-bold decoration-brand decoration-2 underline-offset-6 hover:underline">{p.title}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
