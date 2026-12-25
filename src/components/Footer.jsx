import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-line text-[15px] text-muted">
      <div className="wrap flex flex-wrap gap-x-7 gap-y-2 py-7">
        <span className="mr-auto">© {new Date().getFullYear()} {site.company}</span>
        <a href={`mailto:${site.email}`} className="hover:text-text">{site.email}</a>
        <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="hover:text-text">{site.phone}</a>
        <span>{site.address}</span>
      </div>
    </footer>
  )
}
