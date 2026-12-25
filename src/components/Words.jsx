/** Splits a line into words that can slide up from behind an invisible edge. */
export default function Words({ children }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(' ').map((word, i) => (
          <span key={i}>
            {i > 0 && ' '}
            <span className="-mb-[.18em] inline-block overflow-clip pb-[.18em] align-top">
              <span data-word className="inline-block">{word}</span>
            </span>
          </span>
        ))}
      </span>
    </>
  )
}
