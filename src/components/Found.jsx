const points = [
  { title: 'Opens quickly', text: 'Light pages and small pictures, so people on mobile data don’t have to wait.' },
  { title: 'Google can read it', text: 'Clear titles and descriptions, a sitemap, and your business details in the form Google asks for.' },
  { title: 'Fits every screen', text: 'Phones first, then tablets and computers.' },
  { title: 'Looks right when shared', text: 'Your link shows a picture and a title on WhatsApp.' },
]

/** Speed and search, which every website we build includes. */
export default function Found() {
  return (
    <section className="mt-[clamp(64px,8vw,120px)] bg-surface py-[clamp(56px,7vw,104px)]">
      <div className="wrap grid gap-x-[clamp(32px,5vw,80px)] gap-y-9 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)]">
        <h2 className="section-title">Fast, and easy to find on Google</h2>
        <dl>
          {points.map((p) => (
            <div key={p.title} className="border-t border-line py-6 last:border-b">
              <dt className="font-display text-[clamp(26px,2.4vw,34px)] leading-tight font-extrabold tracking-[-.02em]">{p.title}</dt>
              <dd className="mt-1.5 max-w-[46ch] text-[19px] leading-normal text-muted">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
