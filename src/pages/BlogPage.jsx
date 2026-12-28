import PageTitle from '../components/PageTitle.jsx'
import { blogPosts } from '../data/blog.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

export default function BlogPage() {
  usePageMeta('Blog | 1000X', 'Short guides on selling online, WhatsApp orders, billing and being found on Google.')

  return (
    <>
      <PageTitle title="Blog">Short guides on selling online, written for shop owners.</PageTitle>
      <ul className="wrap">
        {blogPosts.map((post) => (
          <li key={post.slug} className="border-t border-line last:border-b">
            <Link href={`/blog/${post.slug}`} className="group grid gap-x-10 gap-y-3 py-[clamp(26px,3vw,44px)] lg:grid-cols-[170px_minmax(0,1fr)]">
              <span className="text-muted lg:pt-2">{post.date}</span>
              <span>
                <h2 className="text-[clamp(30px,3.8vw,54px)] decoration-brand decoration-3 underline-offset-8 group-hover:underline">{post.title}</h2>
                <span className="mt-3 block max-w-[60ch] text-[19px] leading-normal text-muted">{post.excerpt}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
