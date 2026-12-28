import { Link } from '../hooks/useRouter.jsx'

const styles = {
  primary: 'border-action bg-action text-white hover:border-action-deep hover:bg-action-deep',
  invert: 'border-cta bg-cta text-cta-text outline-white hover:border-cta-hover hover:bg-cta-hover',
  outline: 'border-current/65 outline-current hover:border-current',
}

/** Renders a link, or a real button when given `as="button"`. */
export default function Button({ as, variant = 'outline', className = 'min-h-[56px] px-6 sm:px-7', ...props }) {
  const Tag = as ?? (props.href?.startsWith('/') ? Link : 'a')
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2.5 disabled:opacity-60 rounded-full border-2 text-[19px] font-bold transition duration-250 ease-soft active:scale-97 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}
