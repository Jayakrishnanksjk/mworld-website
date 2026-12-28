/** The opening of every inner page: a heading, and a sentence when it needs one. */
export default function PageTitle({ title, children }) {
  return (
    <div className="wrap pt-[clamp(44px,6vw,88px)] pb-[clamp(32px,4vw,56px)]">
      <h1 className="section-title">{title}</h1>
      {children && <p className="mt-6 max-w-[48ch] text-[clamp(19px,1.7vw,23px)] leading-normal text-muted">{children}</p>}
    </div>
  )
}
