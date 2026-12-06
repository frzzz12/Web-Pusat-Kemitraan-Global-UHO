import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, ChevronDown, ExternalLink, BarChart3, X } from 'lucide-react'
import NewsCard, { newsData } from '../components/NewsCard'
import { initialInternational, initialNational } from '../data/partnerships'

// ── Partner Logo Marquee ──
// Every partner that has a logo, internationals and nationals mixed, split over two rows.
const partnerLogos = [...initialInternational, ...initialNational]
  .filter((p) => Boolean(p.logo))
  .map((p) => ({ id: `${p.university ? 'i' : 'n'}-${p.id}`, name: p.university || p.institution, src: p.logo }))

const logoRows = [
  partnerLogos.filter((_, i) => i % 2 === 0),
  partnerLogos.filter((_, i) => i % 2 === 1),
]

function LogoStrip({ logos, reverse = false }) {
  return (
    <div className="marquee overflow-hidden">
      <ul className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
        {[0, 1].map((copy) =>
          logos.map((logo) => (
            <li
              key={`${copy}-${logo.id}`}
              aria-hidden={copy === 1 ? 'true' : undefined}
              className="flex-shrink-0 mr-4"
            >
              <div className="w-40 h-24 sm:w-44 sm:h-28 bg-white rounded flex items-center justify-center p-4">
                <img
                  src={logo.src}
                  alt={copy === 0 ? logo.name : ''}
                  title={logo.name}
                  loading="lazy"
                  draggable="false"
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

function PartnerMarquee() {
  return (
    <section className="py-16 sm:py-24 bg-[#F0F0ED] overflow-hidden" aria-labelledby="partner-heading">
      <div className="container-xl flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <h2 id="partner-heading" className="text-2xl sm:text-3xl font-bold text-[#161618]">
            Mitra Kerjasama Universitas Halu Oleo
          </h2>
          <p className="text-sm sm:text-base text-[#161618] mt-3 leading-relaxed">
            Universitas, lembaga pemerintah, dan industri di dalam maupun luar negeri yang bekerja sama dengan UHO.
          </p>
        </div>
        <Link
          to="/partnership/international"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline flex-shrink-0"
        >
          Lihat semua kemitraan <ArrowRight size={15} />
        </Link>
      </div>

      <div className="space-y-4">
        <LogoStrip logos={logoRows[0]} />
        <LogoStrip logos={logoRows[1]} reverse />
      </div>
    </section>
  )
}



const announcements = [
  { title: 'Pendaftaran Seleksi Nasional Berdasarkan Prestasi (SNBP) 2025 Dibuka', date: '4 Januari 2025', category: 'Penerimaan' },
  { title: 'Batas Akhir Verifikasi Dokumen Beasiswa KIP Kuliah Semester Ganjil', date: '30 November 2024', category: 'Beasiswa' },
  { title: 'Jadwal Ujian Akhir Semester (UAS) Ganjil Tahun Akademik 2024/2025', date: '16 Desember 2024', category: 'Akademik' },
  { title: 'Pendaftaran Seminar Nasional Riset dan Inovasi Kemaritiman UHO', date: '20 November 2024', category: 'Penelitian' },
  { title: 'Pelaksanaan Wisuda Sarjana dan Pascasarjana UHO Periode III 2024', date: '20 Desember 2024', category: 'Kelulusan' },
]

const agendaItems = [
  { day: '16', month: 'DES', title: 'Ujian Akhir Semester Ganjil 2024/2025', time: '08.00 — Selesai', loc: 'Seluruh Fakultas UHO' },
  { day: '20', month: 'DES', title: 'Wisuda Sarjana dan Pascasarjana Periode III', time: '08.30 WITA', loc: 'Gedung Grha Cendekia UHO' },
  { day: '06', month: 'JAN', title: 'Awal Perkuliahan Semester Genap 2024/2025', time: '07.30 WITA', loc: 'Kampus Bumi Mokodompit' },
  { day: '15', month: 'JAN', title: 'Seminar Nasional Riset Kelautan dan Pesisir', time: '09.00 WITA', loc: 'Aula Rektorat UHO' },
  { day: '01', month: 'FEB', title: 'Pembukaan Registrasi Akun SNBT 2025', time: 'Online', loc: 'Portal SNPMB Kemendikbud' },
]

// ── Hero Background Images ──
const heroImages = [
  '/Kegiatan 1.png',
  '/Kegiatan 2.png',
  '/Kegiatan 2.png',
]

// ── Hero Section ──
function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)

  const go = (idx) => {
    setCurrent(idx)
  }

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length)
    }, 7000)
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <section className="relative bg-[#0F2460] overflow-hidden min-h-[660px] lg:min-h-[740px] flex items-center pt-36 pb-28 md:pt-48 md:pb-36">
      {/* Background Images Crossfade: Only images change, text stays static */}
      {heroImages.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={img}
            alt="Kampus Universitas Halu Oleo"
            className="w-full h-full object-cover"
          />
          {/* Neutral dark scrim overlay for optimal contrast */}
          <div className="absolute inset-0 bg-[#0F2460]/90 md:bg-[#0F2460]/85" />
        </div>
      ))}

      {/* Static Content: Text does not change when carousel changes images */}
      <div className="relative container-xl py-6 md:py-10">
        <div className="max-w-4xl">
          {/* Main Headline: strictly 2 lines or fewer, pure white, enlarged */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] mb-6 tracking-tight"
            style={{ color: '#FFFFFF' }}
          >
            Pusat Kemitraan Global
          </h1>

          {/* Intro Statement: direct, pure white text, SEO-optimized */}
          <p
            className="text-base sm:text-lg lg:text-xl leading-relaxed mb-10 max-w-2xl font-normal"
            style={{ color: 'rgba(255, 255, 255, 0.92)' }}
          >
            Gerbang kemitraan internasional dan mobilitas akademik global Universitas Halu Oleo, menghubungkan sivitas akademika dengan jejaring riset serta institusi bereputasi dunia.
          </p>

          {/* Stats: exact metrics from Times Higher Education, tight-fit container */}
          <div className="inline-grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 bg-white/10 px-6 py-4.5 rounded w-fit">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#FACC15] tracking-tight">801+</div>
              <div className="text-xs text-white/85 mt-1 whitespace-nowrap font-medium">Peringkat THE</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#FACC15] tracking-tight">20.1</div>
              <div className="text-xs text-white/85 mt-1 whitespace-nowrap font-medium">Intl. Outlook</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#FACC15] tracking-tight">19.6</div>
              <div className="text-xs text-white/85 mt-1 whitespace-nowrap font-medium">Teaching</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#FACC15] tracking-tight">17.0</div>
              <div className="text-xs text-white/85 mt-1 whitespace-nowrap font-medium">Industry</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Slide Controls */}
      <div className="absolute bottom-10 left-0 right-0">
        <div className="container-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                className={`h-2 rounded transition-all ${
                  i === current ? 'w-8 bg-[#FACC15]' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go((current - 1 + heroImages.length) % heroImages.length)}
              className="w-9 h-9 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Sebelumnya"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => go((current + 1) % heroImages.length)}
              className="w-9 h-9 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Berikutnya"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}



// ── Data Pemeringkatan Resmi (Dokumen Kinerja ADPPT-LPMPP UHO 2026) ──
const rankingItems = [
  {
    id: 'the-impact',
    name: 'THE Impact Rankings',
    tag: 'SDGs & Keberlanjutan',
    rank: '#35',
    scope: 'Nasional',
    highlight: 'Top 10 Kategori SDG 6',
    desc: 'Peringkat 35 Nasional Overall SDGs dan Top 10 Nasional Kategori SDG 6 (Air Bersih & Sanitasi).',
    fullName: 'Times Higher Education (THE) Impact Rankings 2026',
    summary: 'Pemeringkatan global yang mengukur kontribusi universitas terhadap 17 sasaran pembangunan berkelanjutan (SDGs) PBB.',
    indicators: [
      { label: 'SDG 6: Air Bersih & Sanitasi', value: 'Top 10', note: 'Peringkat Nasional' },
      { label: 'Overall Impact SDGs', value: '#35', note: 'Peringkat Nasional' },
      { label: 'THE World University (WUR)', value: '#11', note: 'Peringkat Nasional' },
      { label: 'THE Asia University', value: '#23', note: 'Peringkat Nasional' },
    ],
    analysis: 'UHO meraih posisi prestisius Top 10 Nasional dalam pengelolaan dan riset air bersih serta sanitasi berkelanjutan (SDG 6). Capaian ini memperkuat rekognisi UHO sebagai pusat keunggulan kemaritiman, lingkungan pesisir, dan konservasi sumber daya alam di kawasan Wallacea.',
    source: 'Times Higher Education World University Rankings',
    url: 'https://www.timeshighereducation.com/world-university-rankings/universitas-halu-oleo'
  },
  {
    id: 'uigm',
    name: 'UI GreenMetric',
    tag: 'Kampus Hijau Berkelanjutan',
    rank: '#43',
    scope: 'Nasional',
    highlight: 'Dari 217 Perguruan Tinggi',
    desc: 'Kampus Berkelanjutan (Diumumkan resmi di Grha Sabha Pramana UGM Yogyakarta, September 2026).',
    fullName: 'UI GreenMetric World University Rankings 2026',
    summary: 'Pemeringkatan tata kelola lingkungan hidup, efisiensi energi, dan infrastruktur kampus hijau di tingkat nasional dan dunia.',
    indicators: [
      { label: 'Peringkat Nasional', value: '#43', note: 'dari 217 PT di Indonesia' },
      { label: 'Forum Pengumuman', value: 'UGM', note: 'Grha Sabha Pramana (15 Sept 2026)' },
      { label: 'Fokus Prioritas', value: 'Konservasi', note: 'Air & Ruang Terbuka Hijau' },
      { label: 'Pilar Penilaian', value: '6 Kategori', note: 'Infrastruktur Ramah Lingkungan' },
    ],
    analysis: 'Pengumuman resmi di Grha Sabha Pramana UGM menetapkan UHO pada peringkat 43 dari 217 perguruan tinggi peserta se-Indonesia. LPMPP UHO terus mengawal program kampus hijau rendah emisi, konservasi air danau kampus, serta penataan hutan kampus Bumi Mokodompit.',
    source: 'Sekretariat UI GreenMetric Universitas Indonesia',
    url: 'https://greenmetric.ui.ac.id'
  },
  {
    id: 'webometrics',
    name: 'Webometrics',
    tag: 'Kehadiran Riset Digital',
    rank: '#1.512',
    scope: 'Dunia',
    highlight: 'Naik +969 Posisi Dunia',
    desc: 'Peringkat 53 Nasional &bull; Lompat 969 peringkat global (dari 2.481 ke 1.512 dunia).',
    fullName: 'Webometrics Ranking of World Universities 2026',
    summary: 'Sistem evaluasi kehadiran digital, transparansi profil penelitian ilmiah, dan keterbacaan sitasi institusi global.',
    indicators: [
      { label: 'Peringkat Dunia (World Rank)', value: '#1.512', note: 'Lompat dari 2.481 (+969)' },
      { label: 'Peringkat Nasional', value: '#53', note: 'dari 3.000+ PT se-Indonesia' },
      { label: 'Fokus Pembenahan', value: 'Openness', note: 'Transparansi Sitasi Ilmiah' },
      { label: 'Frekuensi Penilaian', value: 'Biannual', note: 'Pembaruan Berkala Jan & Juli' },
    ],
    analysis: 'UHO mencatat lompatan rekor +969 posisi dunia berkat keterbukaan publikasi ilmiah. Rekomendasi strategis ADPPT-LPMPP berfokus pada standarisasi penulisan afiliasi institusi, verifikasi akun Google Scholar dosen (@uho.ac.id), dan penguatan repositori institusi Open Access.',
    source: 'Cybermetrics Lab (CSIC) Spanyol',
    url: 'https://www.webometrics.info'
  }
]

// Data Rekapitulasi Target Renstra UHO Triwulan III 2026 (Tabel 5 Dokumen LPMPP)
const renstraSummary = [
  { name: 'THE WUR (World University)', rank: '#11', target: 'Min. 45', status: 'Melampaui Target' },
  { name: 'THE Asia University', rank: '#23', target: 'Min. 45', status: 'Melampaui Target' },
  { name: 'THE ISCR (Interdisciplinary)', rank: '#27', target: 'Min. 45', status: 'Melampaui Target' },
  { name: 'THE Impact Rankings (Overall)', rank: '#35', target: 'Min. 45', status: 'Melampaui Target' },
  { name: 'EduRank Indonesia', rank: '#42', target: 'Min. 45', status: 'Memenuhi Target' },
  { name: 'UI GreenMetric (UIGM)', rank: '#43', target: 'Min. 45', status: 'Memenuhi Target' },
  { name: 'Scimago Institutions (SIR)', rank: '#47', target: 'Min. 45', status: 'Evaluasi ADPPT' },
  { name: 'Webometrics Indonesia', rank: '#53', target: 'Min. 45', status: 'Evaluasi ADPPT' },
]

// ── Interactive Ranking Highlights Section (THE Impact, UI GreenMetric, Webometrics) ──
function NationalRankingStrip() {
  const [activeId, setActiveId] = useState(null)
  const [viewMode, setViewMode] = useState('cards') // 'cards' | 'renstra'

  const activeItem = rankingItems.find((item) => item.id === activeId)

  const handleCardClick = (id) => {
    setViewMode('cards')
    if (activeId === id) {
      setActiveId(null)
    } else {
      setActiveId(id)
    }
  }

  return (
    <section className="bg-white border-b border-[#E4E4E0] py-7 sm:py-9">
      <div className="container-xl">
        {/* Section Header with View Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#161618]">
              Rekognisi Institusional
            </h2>
            <p className="text-xs sm:text-sm text-[#545458] mt-1">
              Data resmi capaian pemeringkatan nasional dan internasional (Laporan Kinerja ADPPT-LPMPP UHO 2026)
            </p>
          </div>

          {/* Interactive Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 bg-[#F0F0ED] rounded">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                viewMode === 'cards'
                  ? 'bg-white text-[#161618] shadow-none border border-[#E4E4E0]'
                  : 'text-[#545458] hover:text-[#161618]'
              }`}
            >
              3 Fokus Pemeringkatan
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('renstra')
                setActiveId(null)
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors flex items-center gap-1.5 ${
                viewMode === 'renstra'
                  ? 'bg-white text-[#161618] shadow-none border border-[#E4E4E0]'
                  : 'text-[#545458] hover:text-[#161618]'
              }`}
            >
              <BarChart3 size={13} />
              Evaluasi Target Renstra
            </button>
          </div>
        </div>

        {/* ── MODE 1: 3 CARDS + INTERACTIVE DRAWER ── */}
        {viewMode === 'cards' && (
          <div>
            {/* The 3 Clickable Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
              {rankingItems.map((item) => {
                const isActive = activeId === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCardClick(item.id)}
                    className={`relative text-left p-5 rounded border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#0F2460] bg-white border-t-4 border-t-[#0F2460] shadow-sm'
                        : 'border-[#E4E4E0] bg-white hover:border-[#161618] hover:bg-[#FCFCFA]'
                    }`}
                  >
                    {/* Active downward pointing caret */}
                    {isActive && (
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-x-[7px] border-x-transparent border-t-[7px] border-t-[#0F2460] z-20" />
                    )}

                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-[#545458]">
                        {item.tag}
                      </span>
                      <span className="text-[11px] font-medium text-[#0F2460] bg-[#EFF6FF] px-2 py-0.5 rounded">
                        {item.highlight}
                      </span>
                    </div>

                    <div className="text-xs font-medium text-[#545458] mb-1">
                      {item.name}
                    </div>

                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-3xl sm:text-4xl font-bold text-[#161618] tracking-tight">
                        {item.rank}
                      </span>
                      <span className="text-xs font-semibold text-[#1D4ED8]">
                        {item.scope}
                      </span>
                    </div>

                    <p className="text-xs text-[#545458] leading-relaxed line-clamp-2 mb-3">
                      {item.desc}
                    </p>

                    <div className="pt-2.5 border-t border-[#E4E4E0] flex items-center justify-between text-xs font-semibold text-[#1D4ED8]">
                      <span>{isActive ? 'Tutup Rincian' : 'Buka Rincian & Indikator'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${isActive ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Smooth Animated Accordion Drawer */}
            <div
              className={`grid transition-[grid-template-rows,opacity,margin] duration-350 ease-out ${
                activeItem
                  ? 'grid-rows-[1fr] opacity-100 mt-5'
                  : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
              }`}
            >
              <div className="overflow-hidden">
                {activeItem && (
                  <div
                    key={activeItem.id}
                    className="p-6 sm:p-7 bg-[#F8F8F6] border border-[#E4E4E0] rounded animate-fade-in-slide shadow-sm"
                  >
                    {/* Panel Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E4E4E0]">
                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-[#161618]">
                          {activeItem.fullName}
                        </h3>
                        <p className="text-xs text-[#545458] mt-0.5">
                          {activeItem.summary}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveId(null)}
                        className="self-start sm:self-center px-2.5 py-1 text-xs font-semibold text-[#545458] hover:text-[#161618] bg-white border border-[#E4E4E0] rounded flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        <X size={13} />
                        Tutup
                      </button>
                    </div>

                    {/* 4 Metric Columns */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                      {activeItem.indicators.map((ind, i) => (
                        <div key={i} className="p-3.5 bg-white border border-[#E4E4E0] rounded transition-transform hover:-translate-y-0.5 duration-150">
                          <div className="text-xs text-[#545458] mb-1 leading-snug">
                            {ind.label}
                          </div>
                          <div className="text-2xl font-bold text-[#161618]">
                            {ind.value}
                          </div>
                          <div className="text-[11px] text-[#1D4ED8] font-medium mt-0.5">
                            {ind.note}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Official Analysis & Recommendation */}
                    <div className="bg-white border border-[#E4E4E0] p-4 rounded mb-5">
                      <div className="text-xs font-bold text-[#161618] mb-1">
                        Evaluasi & Rencana Strategis ADPPT-LPMPP UHO
                      </div>
                      <p className="text-xs sm:text-sm text-[#545458] leading-relaxed">
                        {activeItem.analysis}
                      </p>
                    </div>

                    {/* Footer with External Link & Switchers */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E4E4E0] text-xs">
                      <a
                        href={activeItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] hover:underline"
                      >
                        Kunjungi Laman Resmi {activeItem.name} <ExternalLink size={13} />
                      </a>

                      <div className="flex items-center gap-2 text-[#545458]">
                        <span>Lihat lainnya:</span>
                        {rankingItems
                          .filter((x) => x.id !== activeItem.id)
                          .map((other) => (
                            <button
                              key={other.id}
                              type="button"
                              onClick={() => setActiveId(other.id)}
                              className="font-semibold text-[#161618] hover:text-[#1D4ED8] underline cursor-pointer"
                            >
                              {other.name}
                            </button>
                          ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ── MODE 2: EVALUASI TARGET RENSTRA (TABLE 5 LAPORAN KINERJA) ── */}
        {viewMode === 'renstra' && (
          <div className="p-6 sm:p-7 bg-[#F8F8F6] border border-[#E4E4E0] rounded animate-fade-in-slide">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-[#E4E4E0]">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#161618]">
                  Capaian Kinerja Pemeringkatan Nasional (Target Renstra Min. 45)
                </h3>
                <p className="text-xs text-[#545458] mt-0.5">
                  Berdasarkan Laporan Kinerja Triwulan III Tahun 2026 Pusat ADPPT-LPMPP UHO
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-white px-3 py-1.5 border border-[#E4E4E0] rounded text-right">
                  <div className="text-[11px] text-[#545458]">Rata-rata Nasional</div>
                  <div className="text-base font-bold text-[#161618]">Peringkat #38</div>
                </div>
                <div className="bg-[#0F2460] text-white px-3 py-1.5 rounded text-right">
                  <div className="text-[11px] text-white/80">Capaian Kinerja</div>
                  <div className="text-base font-bold text-[#FACC15]">100%</div>
                </div>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto bg-white border border-[#E4E4E0] rounded">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E4E4E0] bg-[#FAFAFA] text-xs font-semibold text-[#545458]">
                    <th className="py-2.5 px-4">Lembaga Pemeringkatan</th>
                    <th className="py-2.5 px-4">Realisasi UHO (TW III 2026)</th>
                    <th className="py-2.5 px-4">Target Kinerja Renstra</th>
                    <th className="py-2.5 px-4 text-right">Status Evaluasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4E0]">
                  {renstraSummary.map((row, i) => (
                    <tr key={i} className="hover:bg-[#F8F8F6]">
                      <td className="py-2.5 px-4 font-semibold text-[#161618]">{row.name}</td>
                      <td className="py-2.5 px-4 font-bold text-[#1D4ED8]">{row.rank}</td>
                      <td className="py-2.5 px-4 text-[#545458]">{row.target}</td>
                      <td className="py-2.5 px-4 text-right">
                        <span className="font-semibold text-xs text-[#0F2460] bg-[#EFF6FF] px-2 py-0.5 rounded">
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-[#545458] mt-4 leading-relaxed">
              Catatan Resmi LPMPP UHO: Pelaksanaan kegiatan pemeringkatan Triwulan III 2026 memenuhi target minimal 45 dengan rata-rata peringkat nasional 38. Universitas Halu Oleo terus meningkatkan pengisian borang institusi, standarisasi sitasi Scopus, dan kebijakan kampus berkelanjutan.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}


// ── Main Home Page ──
export default function Home() {
  return (
    <div>
      {/* 1. HERO CAROUSEL */}
      <HeroCarousel />

      {/* 2. REKOGNISI PERINGKAT NASIONAL (THE Impact, UIGM, Webometrics) */}
      <NationalRankingStrip />

      {/* 3. BERITA & PENGUMUMAN */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
                Berita dan Informasi Kampus
              </h2>
              <p className="text-sm sm:text-base text-[#545458] mt-2">
                Perkembangan riset, prestasi mahasiswa, dan kabar terkini dari Universitas Halu Oleo.
              </p>
            </div>
            <Link
              to="/news/1"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline flex-shrink-0"
            >
              Arsip Berita Lengkap <ArrowRight size={15} />
            </Link>
          </div>

          {/* Editorial Grid: 1 Featured Lead + YouTube Video Left | 2 Side Articles Right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <NewsCard news={newsData[0]} featured />

              {/* YouTube Video Frame */}
              <div className="bg-white border border-[#E4E4E0] overflow-hidden">
                <div className="relative w-full aspect-video bg-[#0F2460]">
                  <iframe
                    src="https://www.youtube.com/embed/nahZLFvnoAY?rel=0"
                    title="Video Universitas Halu Oleo"
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[#161618] leading-snug">
                      Dokumentasi Video Universitas Halu Oleo
                    </h3>
                    <p className="text-xs text-[#545458] mt-0.5">
                      Sorotan kegiatan akademik, inovasi riset, dan kemitraan kampus
                    </p>
                  </div>
                  <a
                    href="https://youtu.be/nahZLFvnoAY?si=300w_7Lp0TuHD3Wc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] hover:underline flex-shrink-0"
                  >
                    Buka di YouTube <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <NewsCard news={newsData[1]} />
              <NewsCard news={newsData[2]} />
            </div>
          </div>
        </div>
      </section>



      {/* 4. INFORMASI PENGUMUMAN TERBARU & JADWAL AGENDA KAMPUS */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Pengumuman Resmi dan Agenda Akademik
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Jadwal pelaksanaan administrasi, ujian, wisuda, dan pemberitahuan penting bagi seluruh civitas akademika.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Pengumuman Terbaru */}
            <div>
              <h3 className="text-lg font-bold text-[#161618] mb-4 pb-2 border-b border-[#E4E4E0]">
                Pengumuman Terbaru
              </h3>
              <div className="divide-y divide-[#E4E4E0] bg-white border border-[#E4E4E0] rounded">
                {announcements.map((item, i) => (
                  <div key={i} className="p-4 hover:bg-[#F8F8F6] transition-colors">
                    <div className="text-xs text-[#545458] mb-1 font-medium">
                      {item.category} &bull; {item.date}
                    </div>
                    <div className="text-sm font-semibold text-[#161618] leading-snug">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Agenda Kampus */}
            <div>
              <h3 className="text-lg font-bold text-[#161618] mb-4 pb-2 border-b border-[#E4E4E0]">
                Jadwal Agenda Mendatang
              </h3>
              <div className="divide-y divide-[#E4E4E0] bg-white border border-[#E4E4E0] rounded">
                {agendaItems.map((ag, i) => (
                  <div key={i} className="p-4 flex items-start gap-4 hover:bg-[#F8F8F6] transition-colors">
                    <div className="w-12 h-12 bg-[#0F2460] text-white rounded flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-[10px] font-semibold text-white/70 leading-none">{ag.month}</span>
                      <span className="text-base font-bold leading-none mt-1">{ag.day}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold text-[#161618] leading-snug mb-1">
                        {ag.title}
                      </div>
                      <div className="text-xs text-[#545458]">
                        {ag.time} &bull; {ag.loc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MITRA KERJASAMA: MARQUEE LOGO NONSTOP */}
      <PartnerMarquee />
    </div>
  )
}
