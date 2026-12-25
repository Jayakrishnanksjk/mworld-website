import { Link } from '../hooks/useRouter.jsx'

const styles = {
  primary: 'border-cyan bg-cyan text-cyan-ink hover:border-cyan-soft hover:bg-cyan-soft',
  outline: 'border-line hover:border-text',
}

/** Renders a link, or a real button when given `as="button"`. */
export default function Button({ as, variant = 'outline', className = 'min-h-[54px] px-6', ...props }) {
  const Tag = as ?? (props.href?.startsWith('/') ? Link : 'a')
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2.5 disabled:opacity-60 rounded-[14px] border font-bold transition duration-250 ease-soft active:scale-97 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}
