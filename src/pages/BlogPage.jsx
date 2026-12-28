import Drawing, { groundOf } from '../components/Drawing.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { blogPosts } from '../data/blog.js'
import { getSolutionBySlug } from '../data/solutions.js'
import { Link, usePageMeta } from '../hooks/useRouter.jsx'

const [latest, ...older] = blogPosts
const topic = getSolutionBySlug(latest.relatedSolution)

export default function BlogPage() {
  usePageMeta('Blog | 1000X', 'Short guides on selling online, WhatsApp orders, billing and being found on Google.')

  return (
    <>
      <PageTitle title="Blog">Short guides on selling online, written for shop owners.</PageTitle>
      <article className="wrap">
        <div style={{ backgroundColor: groundOf(topic).ground, color: groundOf(topic).ink }} className="grid gap-x-10 gap-y-10 rounded-[28px] p-7 lg:grid-cols-2 lg:items-center lg:p-14">
          <div>
            <p className="font-bold">{latest.date}</p>
            <h2 className="mt-4 text-[clamp(42px,5.4vw,78px)]">{latest.title}</h2>
            <p className="mt-5 max-w-[42ch] text-[clamp(19px,1.6vw,22px)] leading-normal">{latest.excerpt}</p>
            <Link href={`/blog/${latest.slug}`} className="mt-5 inline-flex min-h-11 items-center text-xl font-bold underline decoration-2 underline-offset-6 outline-current">Read it</Link>
          </div>
          <Drawing solution={topic} />
        </div>
      </article>
      <ul className="wrap mt-[clamp(28px,4vw,56px)]">
        {older.map((post) => (
          <li key={post.slug} className="border-b border-line first:border-t">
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
