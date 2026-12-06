import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Check } from 'lucide-react'
import { internationalPrograms } from '../data/internationalPrograms'
import { useLanguage } from '../context/useLanguage'
import FlagIcon from './FlagIcon'

function buildNavItems(n) {
  return [
    { label: n.home, path: '/' },
    { label: n.about, path: '/about' },
    {
      label: n.internationalProgram,
      path: '/international',
      children: [
        { label: n.allPrograms, path: '/international' },
        ...internationalPrograms.map((p) => ({ label: p.name, path: `/international/${p.slug}` })),
      ],
    },
    {
      label: n.academicMobility,
      path: '/academic-mobility',
      children: [
        { label: n.studentMobility, path: '/academic-mobility' },
        { label: n.staffMobility, path: '/academic-mobility/staff' },
      ],
    },
    {
      label: n.partnership,
      path: '/partnership',
      children: [
        { label: n.international, path: '/partnership/international' },
        { label: n.national, path: '/partnership/national' },
      ],
    },
    {
      label: n.information,
      path: '/information',
      children: [
        { label: n.campusLife, path: '/information/campus-life' },
        { label: n.healthCare, path: '/information/health-care' },
        { label: n.studyProgram, path: '/information/study-program' },
        { label: n.studentGuide, path: '/information/student-guide' },
        { label: n.researcherDatabase, path: '/information/researcher-database' },
        { label: n.visaImmigration, path: '/information/visa-immigration' },
        { label: n.cultureBipa, path: '/information/culture-bipa' },
        { label: n.globalLounge, path: '/information/global-lounge' },
        { label: n.dormitory, path: '/information/dormitory' },
      ],
    },
    { label: n.download, path: '/download' },
    { label: n.faq, path: '/faq' },
  ]
}

function LanguageSwitcher({ scrolled, isOpen, onToggle, onClose }) {
  const { lang, currentLanguage, setLanguage, t, languages } = useLanguage()

  return (
    <div className="relative flex-shrink-0 notranslate" translate="no">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t.chooseLanguage}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
          scrolled
            ? isOpen
              ? 'bg-[#E4E4E0] text-[#0A0A0A]'
              : 'bg-[#F0F0ED] text-[#0A0A0A] hover:bg-[#E4E4E0]'
            : isOpen
              ? 'bg-white/25 text-[#FACC15]'
              : 'bg-white/12 text-white hover:bg-white/20'
        }`}
      >
        <FlagIcon code={currentLanguage.code} className="w-5 h-3.5" />
        <span>{currentLanguage.short}</span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t.chooseLanguage}
          className="absolute right-0 top-full mt-2 w-64 bg-white border border-[#E4E4E0] shadow-xl rounded py-1.5 z-50 max-h-[75vh] overflow-y-auto"
        >
          <div className="px-3.5 py-2 text-xs font-semibold text-[#52525B] border-b border-[#E4E4E0]">
            {t.chooseLanguage}
          </div>
          {languages.map((item) => {
            const active = item.code === lang
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLanguage(item.code)
                  onClose()
                }}
                className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1D4ED8] font-semibold'
                    : 'text-[#161618] hover:bg-[#F8F8F6]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <FlagIcon code={item.code} className="w-5 h-3.5" />
                  <span className="w-6 text-xs font-semibold text-[#52525B] flex-shrink-0">
                    {item.short}
                  </span>
                  <span className="truncate">{item.nativeName}</span>
                </span>
                {active && <Check size={14} className="text-[#1D4ED8] flex-shrink-0" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const [prevKey, setPrevKey] = useState(location.key)
  const navRef = useRef(null)
  const { t } = useLanguage()

  if (prevKey !== location.key) {
    setPrevKey(location.key)
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  const navItems = buildNavItems(t.nav)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenDropdown(null)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null)
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', handler)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const isActive = (item) =>
    item.path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(item.path)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 notranslate ${
        scrolled
          ? 'bg-[#FFFFFF] border-b border-[#E4E4E0]'
          : 'bg-[#0F2460]'
      }`}
      translate="no"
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
              <a href="#" className="hover:text-[#0F2460] hover:underline transition-colors">{t.portalStudent}</a>
              <span className="text-[#0F2460]/30">|</span>
              <a href="#" className="hover:text-[#0F2460] hover:underline transition-colors">{t.portalLecturer}</a>
              <span className="text-[#0F2460]/30">|</span>
              <a href="https://siakadbeta.uho.ac.id/site/login" className="hover:text-[#0F2460] hover:underline transition-colors">SIAKAD</a>
            </div>
          </div>
        </div>
      )}

      {/* Main Bar */}
      <nav>
        <div className="container-xl">
          <div className="flex items-center justify-between h-[68px] gap-2">
            {/* Wordmark & Name */}
            <Link to="/" className="flex items-center gap-3 flex-shrink-0">
              <img
                src="/logo-uho.png"
                alt="Logo Universitas Halu Oleo"
                className="w-10 h-10 object-contain flex-shrink-0"
              />
              <div>
                <div className={`font-bold text-sm leading-tight whitespace-nowrap ${scrolled ? 'text-[#161618]' : 'text-white'}`}>
                  Universitas Halu Oleo
                </div>
                <div className={`text-xs leading-tight hidden sm:block lg:hidden xl:block whitespace-nowrap ${scrolled ? 'text-[#545458]' : 'text-white/70'}`}>
                  {t.subtitle}
                </div>
              </div>
            </Link>

            {/* Desktop Navigation + Top-Right Language Switcher */}
            <div className="hidden lg:flex items-center gap-0.5 flex-nowrap">
              {navItems.map((item) => (
                <div
                  key={item.path}
                  className="relative group flex-shrink-0"
                  onMouseEnter={() => item.children && setOpenDropdown(item.path)}
                  onMouseLeave={() => item.children && setOpenDropdown(null)}
                >
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.path ? null : item.path)}
                        className={`flex items-center gap-1 px-1.5 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium whitespace-nowrap rounded transition-colors ${
                          scrolled
                            ? isActive(item) || openDropdown === item.path
                              ? 'text-[#1D4ED8] bg-[#F0F0ED]'
                              : 'text-[#161618] hover:text-[#1D4ED8] hover:bg-[#F0F0ED]'
                            : isActive(item) || openDropdown === item.path
                              ? 'text-[#FACC15] bg-white/10'
                              : 'text-white/90 hover:text-white hover:bg-white/10'
                        }`}
                      >
                        <span className="whitespace-nowrap">{item.label}</span>
                        <ChevronDown
                          size={13}
                          className={`transition-transform duration-300 flex-shrink-0 ${openDropdown === item.path ? 'rotate-180' : ''}`}
                        />
                      </button>

                      {/* Smooth animated dropdown container */}
                      <div
                        className={`absolute top-full left-0 pt-2 z-50 min-w-[220px] transition-all duration-300 ease-out transform ${
                          openDropdown === item.path
                            ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                            : 'opacity-0 -translate-y-2.5 invisible pointer-events-none'
                        }`}
                      >
                        <div className="bg-white border border-[#E4E4E0] shadow-lg rounded overflow-hidden py-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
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
                      className={`flex items-center px-1.5 xl:px-2.5 py-2 text-xs xl:text-[13px] font-medium whitespace-nowrap rounded transition-colors ${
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

              <div className="ml-2">
                <LanguageSwitcher
                  scrolled={scrolled}
                  isOpen={openDropdown === 'lang-desktop'}
                  onToggle={() => setOpenDropdown(openDropdown === 'lang-desktop' ? null : 'lang-desktop')}
                  onClose={() => setOpenDropdown(null)}
                />
              </div>
            </div>

            {/* Mobile Right Controls: Language Switcher + Menu Toggle */}
            <div className="lg:hidden flex items-center gap-2">
              <LanguageSwitcher
                scrolled={scrolled}
                isOpen={openDropdown === 'lang-mobile'}
                onToggle={() => {
                  setMenuOpen(false)
                  setOpenDropdown(openDropdown === 'lang-mobile' ? null : 'lang-mobile')
                }}
                onClose={() => setOpenDropdown(null)}
              />
              <button
                className={`p-2 rounded transition-colors ${
                  scrolled ? 'text-[#161618] hover:bg-[#F0F0ED]' : 'text-white hover:bg-white/10'
                }`}
                onClick={() => {
                  setOpenDropdown(null)
                  setMenuOpen(!menuOpen)
                }}
                aria-label="Navigasi"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <div className="lg:hidden bg-white border-b border-[#E4E4E0] max-h-[80vh] overflow-y-auto">
            <div className="container-xl py-3 space-y-1">
              {navItems.map((item) => (
                <div key={item.path}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.path ? null : item.path)}
                        className="w-full flex justify-between items-center px-3 py-2.5 text-sm font-medium text-[#161618] hover:bg-[#F0F0ED] rounded transition-colors"
                      >
                        {item.label}
                        <ChevronDown size={14} className={`transition-transform duration-150 ${openDropdown === item.path ? 'rotate-180' : ''}`} />
                      </button>
                      {openDropdown === item.path && (
                        <div className="ml-4 pl-3 border-l-2 border-[#E4E4E0] my-1 space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.path}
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
