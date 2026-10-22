import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function PageBanner({ title, subtitle, breadcrumbs = [] }) {
  return (
    <section className="bg-[#0F2460] text-white pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="container-xl">
        {/* Breadcrumb */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-xs text-white/70 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Beranda</Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-white/40" />
                <span className={i === breadcrumbs.length - 1 ? 'text-white font-medium' : 'hover:text-white transition-colors'}>
                  {crumb}
                </span>
              </span>
            ))}
          </nav>
        )}

        {/* Title: 2 lines or fewer */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-3xl">
          {title}
        </h1>

        {subtitle && (
          <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
