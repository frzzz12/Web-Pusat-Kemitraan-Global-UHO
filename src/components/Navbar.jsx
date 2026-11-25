import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone, Mail, MapPin } from 'lucide-react'
import { internationalPrograms } from '../data/internationalPrograms'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'International Program',
    path: '/international',
    children: [
      { label: 'All Programs', path: '/international' },
      ...internationalPrograms.map((p) => ({ label: p.name, path: `/international/${p.slug}` })),
    ]
  },
  {
    label: 'Academic Mobility',
    path: '/academic-mobility',
    children: [
      { label: 'Student Mobility', path: '/academic-mobility' },
      { label: 'Staff Mobility', path: '/academic-mobility/staff' },
    ]
  },
  {
    label: 'Partnership',
    path: '/partnership',
    children: [
      { label: 'International', path: '/partnership/international' },
      { label: 'National', path: '/partnership/national' },
    ]
  },
  {
    label: 'Information',
    path: '/information',
    children: [
      { label: 'Campus Life', path: '/information/campus-life' },
      { label: 'Health Care', path: '/information/health-care' },
      { label: 'Study Program', path: '/information/study-program' },
      { label: 'Student Guide', path: '/information/student-guide' },
      { label: 'Researcher Database', path: '/information/researcher-database' },
      { label: 'Visa & Immigration', path: '/information/visa-immigration' },
      { label: 'Culture (BIPA)', path: '/information/culture-bipa' },
      { label: 'Global Lounge Destination', path: '/information/global-lounge' },
      { label: 'Dormitory', path: '/information/dormitory' },
    ]
  },
  { label: 'Download', path: '/download' },
  { label: 'FAQ', path: '/faq' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }, [location])

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isActive = (item) =>
    item.path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(item.path)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
        scrolled
          ? 'bg-[#FFFFFF] border-b border-[#E4E4E0]'
          : 'bg-[#0F2460]'
      }`}
      ref={navRef}
    >
      {/* Top Utility Bar (UHO Gold with Navy Text) */}
      {!scrolled && (
        <div className="bg-[#FACC15] text-[#0F2460] border-b border-[#0F2460]/15 hidden md:block">
          <div className="container-xl flex justify-between items-center py-2 text-xs font-medium">
            <div className="flex items-center gap-6 text-[#0F2460]/90">
              <span className="flex items-center gap-1.5"><Phone size={12} className="text-[#0F2460]" /> (0401) 3193737</span>
              <span className="flex items-center gap-1.5"><Mail size={12} className="text-[#0F2460]" /> info@uho.ac.id</span>
              <span className="flex items-center gap-1.5"><MapPin size={12} className="text-[#0F2460]" /> Kendari, Sulawesi Tenggara</span>
            </div>
            <div className="flex items-center gap-4 text-[#0F2460]/85">
              <a href="#" className="hover:text-[#0F2460] hover:underline transition-colors">Portal Mahasiswa</a>
              <span className="text-[#0F2460]/30">|</span>
              <a href="#" className="hover:text-[#0F2460] hover:underline transition-colors">Portal Dosen</a>
              <span className="text-[#0F2460]/30">|</span>
              <a href="https://siakadbeta.uho.ac.id/site/login" className="hover:text-[#0F2460] hover:underline transition-colors">SIAKAD</a>
            </div>
          </div>
        </div>
      )}

      {/* Main Bar */}
      <nav>
        <div className="container-xl">
          <div className="flex items-center justify-between h-[68px]">
            {/* Wordmark & Name */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <img
                src="/logo-uho.png"
                alt="Logo Universitas Halu Oleo"
                className="w-10 h-10 object-contain flex-shrink-0"
              />
              <div>
                <div className={`font-bold text-sm leading-tight ${scrolled ? 'text-[#161618]' : 'text-white'}`}>
                  Universitas Halu Oleo
                </div>
                <div className={`text-xs leading-tight ${scrolled ? 'text-[#545458]' : 'text-white/70'}`}>
                  Kampus Hijau Bumi Mokodompit
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-0.5 flex-nowrap">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group flex-shrink-0"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className={`flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium whitespace-nowrap rounded transition-colors ${
                          scrolled
                            ? isActive(item) || openDropdown === item.label
                              ? 'text-[#1D4ED8] bg-[#F0F0ED]'
                              : 'text-[#161618] hover:text-[#1D4ED8] hover:bg-[#F0F0ED]'
                            : isActive(item) || openDropdown === item.label
                              ? 'text-[#FACC15] bg-white/10'
                              : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span className="whitespace-nowrap">{item.label}</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-300 flex-shrink-0 ${openDropdown === item.label ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {/* Smooth animated dropdown container - clearly perceptible transition */}
                      <div
                        className={`absolute top-full left-0 pt-2 z-50 min-w-[220px] transition-all duration-300 ease-out transform ${
                          openDropdown === item.label
                            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                            : 'opacity-0 -translate-y-2.5 invisible pointer-events-none'
                        }`}
                      >
                        <div className="bg-white border border-[#E4E4E0] shadow-lg rounded overflow-hidden py-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.path}
                              className="block px-4 py-2.5 text-[13px] text-[#161618] hover:bg-[#F0F0ED] hover:text-[#1D4ED8] transition-colors whitespace-nowrap font-medium"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`flex items-center px-2.5 py-2 text-[13px] font-medium whitespace-nowrap rounded transition-colors ${
                        scrolled
                          ? isActive(item)
                            ? 'text-[#1D4ED8] bg-[#F0F0ED]'
                            : 'text-[#161618] hover:text-[#1D4ED8] hover:bg-[#F0F0ED]'
                          : isActive(item)
                            ? 'text-[#FACC15] bg-white/10'
                            : 'text-white/90 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span className="whitespace-nowrap">{item.label}</span>
                    </Link>
                  )}
                </div>
              ))}
              
            </div>

            {/* Mobile Toggle */}
            <button
              className={`lg:hidden p-2 rounded transition-colors ${
                scrolled ? 'text-[#161618] hover:bg-[#F0F0ED]' : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Navigasi"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-b border-[#E4E4E0] max-h-[80vh] overflow-y-auto">
            <div className="container-xl py-3 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                        className="w-full flex justify-between items-center px-3 py-2.5 text-sm font-medium text-[#161618] hover:bg-[#F0F0ED] rounded transition-colors"
                      >
                        {item.label}
                        <ChevronDown size={14} className={`transition-transform duration-150 ${openDropdown === item.label ? 'rotate-180' : ''}`} />
                      </button>
                      {openDropdown === item.label && (
                        <div className="ml-4 pl-3 border-l-2 border-[#E4E4E0] my-1 space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.path}
                              className="block py-2 text-sm text-[#545458] hover:text-[#1D4ED8] transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className={`block px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                        isActive(item) ? 'text-[#1D4ED8] bg-[#F0F0ED]' : 'text-[#161618] hover:bg-[#F0F0ED]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-[#E4E4E0] text-xs text-[#545458] px-3 space-y-1">
                <div>(0401) 3193737</div>
                <div>info@uho.ac.id</div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
