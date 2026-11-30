import { useState, useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Search, RotateCcw, ExternalLink, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import PageBanner from '../../components/PageBanner'
import { researchers, sintaUrl } from '../../data/researchers'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

const faculties = Array.from(new Set(researchers.map((r) => r.faculty))).sort()
const departmentsByFaculty = faculties.reduce((acc, fac) => {
  acc[fac] = Array.from(new Set(researchers.filter((r) => r.faculty === fac).map((r) => r.department))).sort()
  return acc
}, {})

const researchFields = Array.from(new Set(researchers.map((r) => r.researchField))).sort()
const sdgList = Array.from(
  new Map(
    researchers.flatMap((r) => r.sdgs).map((s) => [s.code, s])
  ).values()
).sort((a, b) => Number(a.code.replace(/\D/g, '')) - Number(b.code.replace(/\D/g, '')))

const fieldClass =
  'w-full text-sm bg-white border border-[#E4E4E0] rounded px-3 py-2 text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]'

function matchesTokens(haystack, query, mode) {
  const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return true
  const text = haystack.toLowerCase()
  return mode === 'or'
    ? tokens.some((t) => text.includes(t))
    : tokens.every((t) => text.includes(t))
}

function getSearchableText(r, scope) {
  if (scope === 'name') return `${r.name} ${r.sortName}`
  if (scope === 'theme') return `${r.researchField} ${r.themes.join(' ')} ${r.keywords.join(' ')} ${r.summary}`
  if (scope === 'affiliation') return `${r.faculty} ${r.department} ${r.lab}`
  return `${r.name} ${r.sortName} ${r.rank} ${r.faculty} ${r.department} ${r.lab} ${r.researchField} ${r.themes.join(' ')} ${r.keywords.join(' ')} ${r.summary}`
}

// ===== DETAIL PROFILE VIEW (Kanazawa detail_en.php structure) =====
function ResearcherDetailView({ researcher }) {
  const [sectionTab, setSectionTab] = useState('all')

  const sortedAll = useMemo(
    () => [...researchers].sort((a, b) => a.sortName.localeCompare(b.sortName)),
    []
  )
  const idx = sortedAll.findIndex((r) => r.id === researcher.id)
  const prevResearcher = idx > 0 ? sortedAll[idx - 1] : null
  const nextResearcher = idx >= 0 && idx < sortedAll.length - 1 ? sortedAll[idx + 1] : null

  const detailTabs = [
    { key: 'all', label: 'All sections' },
    { key: 'background', label: 'Basic & Academic Background' },
    { key: 'research', label: 'Research Field & Topics' },
    { key: 'publications', label: 'Papers & Books' },
    { key: 'supervision', label: 'Supervision' },
  ]

  const show = (key) => sectionTab === 'all' || sectionTab === key

  return (
    <div>
      <PageBanner
        title={researcher.name}
        subtitle={`${researcher.rank} · Department of ${researcher.department}, Faculty of ${researcher.faculty}`}
        breadcrumbs={['Information', 'Researcher Database', researcher.sortName]}
      />

      <section className="section-sm bg-[#F8F8F6]">
        <div className="container-xl space-y-6">
          {/* Return bar + Primary SINTA link */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <Link
              to="/information/researcher-database"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <ArrowLeft size={15} /> Back to Researcher Directory
            </Link>

            <a
              href={sintaUrl(researcher)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs w-fit"
            >
              Open SINTA Profile <ExternalLink size={13} />
            </a>
          </div>

          {/* Identity Header Summary */}
          <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-sm font-semibold text-[#1D4ED8]">{researcher.rank}</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] leading-tight">
                  {researcher.name}
                </h2>
                <p className="text-base text-[#52525B]">
                  Faculty of {researcher.faculty} &middot; Department of {researcher.department}
                </p>
                <p className="text-base text-[#0A0A0A] leading-relaxed pt-2 max-w-prose">
                  {researcher.summary}
                </p>
              </div>

              <div className="lg:col-span-4 bg-[#F8F8F6] rounded p-5 space-y-3 text-sm">
                <div>
                  <span className="text-xs font-semibold text-[#52525B] block">Degree</span>
                  <span className="font-semibold text-[#0A0A0A] block mt-0.5">{researcher.degree}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#52525B] block">Research laboratory</span>
                  <span className="font-semibold text-[#0A0A0A] block mt-0.5">{researcher.lab}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#52525B] block">Institutional email</span>
                  <a href={`mailto:${researcher.email}`} className="font-semibold text-[#1D4ED8] hover:underline block mt-0.5">
                    {researcher.email}
                  </a>
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#52525B] block">SINTA record</span>
                  <a
                    href={sintaUrl(researcher)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline mt-0.5"
                  >
                    {researcher.sintaId ? `Author ID ${researcher.sintaId}` : 'Search author on SINTA'}
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Section Navigation Tabs (Kanazawa profile sections) */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Profile sections">
            {detailTabs.map((t) => {
              const active = sectionTab === t.key
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSectionTab(t.key)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0F2460] text-white'
                      : 'bg-white border border-[#E4E4E0] text-[#0A0A0A] hover:bg-[#F0F0ED]'
                  }`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* 1. Basic & Academic Background */}
          {show('background') && (
            <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Basic information</h3>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  <div>
                    <dt className="text-[#52525B] font-semibold">Affiliation</dt>
                    <dd className="text-[#0A0A0A] mt-0.5">Faculty of {researcher.faculty}, Universitas Halu Oleo</dd>
                  </div>
                  <div>
                    <dt className="text-[#52525B] font-semibold">Department</dt>
                    <dd className="text-[#0A0A0A] mt-0.5">{researcher.department}</dd>
                  </div>
                  <div>
                    <dt className="text-[#52525B] font-semibold">Position</dt>
                    <dd className="text-[#0A0A0A] mt-0.5">{researcher.rank}</dd>
                  </div>
                  <div>
                    <dt className="text-[#52525B] font-semibold">Primary research field</dt>
                    <dd className="text-[#0A0A0A] mt-0.5">{researcher.researchField}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Academic background</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="bg-[#F8F8F6] text-xs font-semibold text-[#52525B]">
                        <th className="px-4 py-2.5">Period</th>
                        <th className="px-4 py-2.5">Degree / Field</th>
                        <th className="px-4 py-2.5">University</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E4E4E0]">
                      {researcher.academicBackground.map((edu, i) => (
                        <tr key={i}>
                          <td className="px-4 py-3 text-[#52525B] whitespace-nowrap">{edu.period}</td>
                          <td className="px-4 py-3 font-semibold text-[#0A0A0A]">{edu.degree}</td>
                          <td className="px-4 py-3 text-[#0A0A0A]">{edu.institution}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 2. Research Field, Keywords & Research Topics */}
          {show('research') && (
            <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-3">Research themes & specialty</h3>
                  <ul className="space-y-2 text-sm text-[#0A0A0A]">
                    {researcher.themes.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <span className="text-[#1D4ED8] font-bold">&bull;</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-3">Research keywords</h3>
                  <p className="text-sm text-[#0A0A0A] leading-relaxed">
                    {researcher.keywords.join(' · ')}
                  </p>
                  <h4 className="text-sm font-bold text-[#0A0A0A] mt-5 mb-2">
                    Sustainable Development Goals (SDGs)
                  </h4>
                  <ul className="space-y-1 text-sm text-[#0A0A0A]">
                    {researcher.sdgs.map((s) => (
                      <li key={s.code}>
                        <span className="font-semibold text-[#1D4ED8]">{s.code}</span> &mdash; {s.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Research topics & projects</h3>
                <div className="space-y-3">
                  {researcher.researchProjects.map((proj, i) => (
                    <div key={i} className="p-4 bg-[#F8F8F6] rounded">
                      <div className="text-xs font-semibold text-[#52525B]">
                        {proj.period} &middot; {proj.role}
                      </div>
                      <div className="text-base font-bold text-[#0A0A0A] mt-1">{proj.title}</div>
                      <div className="text-xs text-[#52525B] mt-1">Funding / Partner: {proj.sponsor}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. Papers & Books */}
          {show('publications') && (
            <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8 space-y-8">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <h3 className="text-xl font-bold text-[#0A0A0A]">Selected papers</h3>
                  <a
                    href={sintaUrl(researcher)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Full publication record on SINTA <ExternalLink size={12} />
                  </a>
                </div>
                <ol className="list-decimal pl-5 space-y-4 text-sm text-[#0A0A0A] marker:font-bold marker:text-[#1D4ED8]">
                  {researcher.papers.map((p, i) => (
                    <li key={i} className="pl-2 leading-relaxed">
                      <span className="font-semibold">{p.authors} ({p.year}).</span>{' '}
                      <span>{p.title}.</span>{' '}
                      <span className="text-[#52525B]">{p.journal}.</span>{' '}
                      <span className="text-xs font-semibold text-[#1D4ED8]">[{p.indexing}]</span>
                    </li>
                  ))}
                </ol>
              </div>

              {researcher.booksAndIp?.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Books & intellectual property</h3>
                  <div className="space-y-3">
                    {researcher.booksAndIp.map((item, i) => (
                      <div key={i} className="p-4 bg-[#F8F8F6] rounded flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-semibold text-[#1D4ED8]">
                            {item.type} &middot; {item.year}
                          </span>
                          <div className="text-sm font-bold text-[#0A0A0A] mt-0.5">{item.title}</div>
                        </div>
                        <span className="text-xs text-[#52525B] flex-shrink-0">{item.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 4. Graduate Supervision & Collaboration */}
          {show('supervision') && (
            <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">
                Supervision & international collaboration
              </h3>
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm mb-5">
                <div>
                  <dt className="text-[#52525B] font-semibold">Co-supervision status</dt>
                  <dd className="text-[#0A0A0A] font-semibold mt-0.5">
                    {researcher.supervision.open ? 'Available for supervision' : 'Currently unavailable'}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#52525B] font-semibold">Eligible degree levels</dt>
                  <dd className="text-[#0A0A0A] mt-0.5">{researcher.supervision.levels.join(', ')}</dd>
                </div>
                <div>
                  <dt className="text-[#52525B] font-semibold">Working languages</dt>
                  <dd className="text-[#0A0A0A] mt-0.5">{researcher.supervision.languages.join(', ')}</dd>
                </div>
              </dl>
              <p className="text-sm text-[#0A0A0A] leading-relaxed bg-[#F8F8F6] p-4 rounded">
                {researcher.supervision.notes}
              </p>
            </div>
          )}

          {/* Prev / Next Researcher Navigation */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4">
            {prevResearcher ? (
              <Link
                to={`/information/researcher-database/${prevResearcher.id}`}
                className="bg-white border border-[#E4E4E0] hover:border-[#1D4ED8] rounded px-4 py-3 text-sm flex items-center gap-2 transition-colors"
              >
                <ChevronLeft size={16} className="text-[#1D4ED8] flex-shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs text-[#52525B] block">Previous researcher</span>
                  <span className="font-semibold text-[#0A0A0A] truncate block">{prevResearcher.name}</span>
                </div>
              </Link>
            ) : <div />}

            {nextResearcher && (
              <Link
                to={`/information/researcher-database/${nextResearcher.id}`}
                className="bg-white border border-[#E4E4E0] hover:border-[#1D4ED8] rounded px-4 py-3 text-sm flex items-center justify-end gap-2 text-right transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-xs text-[#52525B] block">Next researcher</span>
                  <span className="font-semibold text-[#0A0A0A] truncate block">{nextResearcher.name}</span>
                </div>
                <ChevronRight size={16} className="text-[#1D4ED8] flex-shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

// ===== MAIN DIRECTORY INDEX & SEARCH VIEW (Kanazawa index_en.php style) =====
export default function ResearcherDatabase() {
  const { id } = useParams()

  const [query, setQuery] = useState('')
  const [searchScope, setSearchScope] = useState('all')
  const [matchMode, setMatchMode] = useState('and')
  const [faculty, setFaculty] = useState('all')
  const [department, setDepartment] = useState('all')
  const [rank, setRank] = useState('all')
  const [researchField, setResearchField] = useState('all')
  const [sdg, setSdg] = useState('all')
  const [initialLetter, setInitialLetter] = useState('all')
  const [browseTab, setBrowseTab] = useState('affiliation') // 'affiliation' | 'alphabet' | 'field'
  const [sortBy, setSortBy] = useState('name')

  // If route has :id, display the Kanazawa-style full profile page
  if (id) {
    const selected = researchers.find((r) => String(r.id) === String(id))
    if (!selected) {
      return (
        <div>
          <PageBanner
            title="Researcher Profile Not Found"
            subtitle="The requested researcher record could not be found in the directory."
            breadcrumbs={['Information', 'Researcher Database']}
          />
          <section className="section bg-[#F8F8F6]">
            <div className="container-xl">
              <Link to="/information/researcher-database" className="btn-primary text-xs">
                <ArrowLeft size={14} /> Return to Researcher Directory
              </Link>
            </div>
          </section>
        </div>
      )
    }
    return <ResearcherDetailView researcher={selected} />
  }

  const availableLetters = new Set(
    researchers.map((r) => r.sortName.charAt(0).toUpperCase())
  )

  const results = researchers
    .filter((r) => {
      if (faculty !== 'all' && r.faculty !== faculty) return false
      if (department !== 'all' && r.department !== department) return false
      if (rank !== 'all' && r.rank !== rank) return false
      if (researchField !== 'all' && r.researchField !== researchField) return false
      if (sdg !== 'all' && !r.sdgs.some((s) => s.code === sdg)) return false
      if (initialLetter !== 'all' && r.sortName.charAt(0).toUpperCase() !== initialLetter) return false
      return matchesTokens(getSearchableText(r, searchScope), query, matchMode)
    })
    .sort((a, b) => {
      if (sortBy === 'faculty') return a.faculty.localeCompare(b.faculty) || a.sortName.localeCompare(b.sortName)
      if (sortBy === 'rank') return a.rank.localeCompare(b.rank) || a.sortName.localeCompare(b.sortName)
      return a.sortName.localeCompare(b.sortName)
    })

  const hasFilters =
    query.trim() !== '' ||
    faculty !== 'all' ||
    department !== 'all' ||
    rank !== 'all' ||
    researchField !== 'all' ||
    sdg !== 'all' ||
    initialLetter !== 'all'

  const resetAll = () => {
    setQuery('')
    setSearchScope('all')
    setMatchMode('and')
    setFaculty('all')
    setDepartment('all')
    setRank('all')
    setResearchField('all')
    setSdg('all')
    setInitialLetter('all')
  }

  return (
    <div>
      <PageBanner
        title="Directory of Researchers"
        subtitle="Search professors and associate professors at Universitas Halu Oleo by keyword, affiliation, research theme or SINTA profile."
        breadcrumbs={['Information', 'Researcher Database']}
      />

      {/* Search & Directory Navigation (Kanazawa RIDB style) */}
      <section className="section-sm bg-[#F8F8F6]">
        <div className="container-xl space-y-8">
          {/* Intro + Search Form */}
          <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                  Search UHO Researchers
                </h2>
                <p className="text-sm sm:text-base text-[#52525B] mt-2 leading-relaxed">
                  Enter keywords for a researcher&apos;s name, specialty, research theme, or department. Every profile links directly to SINTA for full publication records.
                </p>
              </div>
              <div className="text-xs text-[#52525B] bg-[#F8F8F6] px-3 py-2 rounded flex-shrink-0">
                Sample directory &middot; {researchers.length} faculty profiles
              </div>
            </div>

            {/* Keyword Input & Boolean Operators */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#71717A]"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by keyword: Name, research theme, specialty, department..."
                    aria-label="Search researchers by keyword"
                    className="w-full pl-10 pr-4 py-2.5 text-sm sm:text-base bg-[#F8F8F6] border border-[#E4E4E0] rounded text-[#0A0A0A] focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                  />
                </div>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="btn-secondary text-xs py-2.5 px-4 whitespace-nowrap"
                  >
                    <RotateCcw size={13} /> Reset Search
                  </button>
                )}
              </div>

              {/* Search Scope, Match Mode & Rank */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="rd-scope" className="block text-xs font-semibold text-[#52525B] mb-1">
                    Search target
                  </label>
                  <select
                    id="rd-scope"
                    value={searchScope}
                    onChange={(e) => setSearchScope(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="all">All fields (Name, theme, department)</option>
                    <option value="name">Researcher name only</option>
                    <option value="theme">Research theme &amp; specialty keywords</option>
                    <option value="affiliation">Faculty, department &amp; lab</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rd-match" className="block text-xs font-semibold text-[#52525B] mb-1">
                    Keyword operator
                  </label>
                  <select
                    id="rd-match"
                    value={matchMode}
                    onChange={(e) => setMatchMode(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="and">AND — match all keywords</option>
                    <option value="or">OR — match any keyword</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="rd-rank" className="block text-xs font-semibold text-[#52525B] mb-1">
                    Academic rank
                  </label>
                  <select
                    id="rd-rank"
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="all">Professor &amp; Associate Professor</option>
                    <option value="Professor">Professor</option>
                    <option value="Associate Professor">Associate Professor</option>
                  </select>
                </div>
              </div>
            </form>
          </div>

          {/* Kanazawa-style Browse Index */}
          <div className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
            <div className="bg-[#F8F8F6] border-b border-[#E4E4E0] px-5 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-base font-bold text-[#0A0A0A] pb-3 sm:pb-4">
                Browse Directory
              </h2>
              <div className="flex flex-wrap gap-1" role="tablist" aria-label="Directory index modes">
                {[
                  { key: 'affiliation', label: 'By Faculty & Department' },
                  { key: 'alphabet', label: 'Alphabetical Index (A–Z)' },
                  { key: 'field', label: 'By Research Field & SDGs' },
                ].map((tab) => {
                  const active = browseTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setBrowseTab(tab.key)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-t transition-colors cursor-pointer ${
                        active
                          ? 'bg-white text-[#0F2460] border border-b-0 border-[#E4E4E0]'
                          : 'text-[#52525B] hover:text-[#0A0A0A]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="p-5 sm:p-6">
              {/* Tab 1: Browse by Faculty & Department */}
              {browseTab === 'affiliation' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs sm:text-sm text-[#52525B]">
                      Select a faculty or department to list affiliated professors and associate professors.
                    </p>
                    {(faculty !== 'all' || department !== 'all') && (
                      <button
                        type="button"
                        onClick={() => {
                          setFaculty('all')
                          setDepartment('all')
                        }}
                        className="text-xs font-semibold text-[#1D4ED8] hover:underline flex-shrink-0"
                      >
                        All faculties ({researchers.length})
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {faculties.map((fac) => {
                      const facCount = researchers.filter((r) => r.faculty === fac).length
                      const isFacActive = faculty === fac && department === 'all'
                      return (
                        <div
                          key={fac}
                          className={`p-4 rounded transition-colors ${
                            faculty === fac ? 'bg-[#F8F8F6] border border-[#0F2460]' : 'bg-[#F8F8F6] border border-[#E4E4E0]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              if (isFacActive) {
                                setFaculty('all')
                                setDepartment('all')
                              } else {
                                setFaculty(fac)
                                setDepartment('all')
                              }
                            }}
                            className={`text-left w-full text-sm font-bold flex items-center justify-between gap-2 cursor-pointer ${
                              isFacActive ? 'text-[#0F2460]' : 'text-[#0A0A0A] hover:text-[#1D4ED8]'
                            }`}
                          >
                            <span>Faculty of {fac}</span>
                            <span className="text-xs font-semibold text-[#52525B]">({facCount})</span>
                          </button>

                          <ul className="mt-2.5 space-y-1">
                            {departmentsByFaculty[fac].map((dept) => {
                              const deptCount = researchers.filter(
                                (r) => r.faculty === fac && r.department === dept
                              ).length
                              const isDeptActive = faculty === fac && department === dept
                              return (
                                <li key={dept}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (isDeptActive) {
                                        setDepartment('all')
                                      } else {
                                        setFaculty(fac)
                                        setDepartment(dept)
                                      }
                                    }}
                                    className={`text-xs text-left hover:underline cursor-pointer ${
                                      isDeptActive ? 'font-bold text-[#1D4ED8]' : 'text-[#52525B] hover:text-[#1D4ED8]'
                                    }`}
                                  >
                                    Dept. of {dept} ({deptCount})
                                  </button>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Tab 2: Alphabetical Index (A-Z) */}
              {browseTab === 'alphabet' && (
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm text-[#52525B]">
                    Filter researchers alphabetically by first name initial (excluding academic titles).
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setInitialLetter('all')}
                      className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                        initialLetter === 'all'
                          ? 'bg-[#0F2460] text-white'
                          : 'bg-[#F8F8F6] border border-[#E4E4E0] text-[#0A0A0A] hover:bg-[#F0F0ED]'
                      }`}
                    >
                      All
                    </button>
                    {ALPHABET.map((letter) => {
                      const hasData = availableLetters.has(letter)
                      const active = initialLetter === letter
                      return (
                        <button
                          key={letter}
                          type="button"
                          disabled={!hasData}
                          onClick={() => setInitialLetter(active ? 'all' : letter)}
                          className={`w-9 py-1.5 text-xs font-semibold rounded transition-colors ${
                            active
                              ? 'bg-[#0F2460] text-white cursor-pointer'
                              : hasData
                                ? 'bg-[#F8F8F6] border border-[#E4E4E0] text-[#0A0A0A] hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer'
                                : 'bg-[#F8F8F6] text-[#A1A1AA] opacity-55 cursor-not-allowed'
                          }`}
                        >
                          {letter}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Tab 3: Research Field & UN SDGs */}
              {browseTab === 'field' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-bold text-[#0A0A0A]">Research fields</h3>
                      {researchField !== 'all' && (
                        <button
                          type="button"
                          onClick={() => setResearchField('all')}
                          className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                        >
                          Show all
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {researchFields.map((rf) => {
                        const count = researchers.filter((r) => r.researchField === rf).length
                        const active = researchField === rf
                        return (
                          <button
                            key={rf}
                            type="button"
                            onClick={() => setResearchField(active ? 'all' : rf)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0F2460] text-white'
                                : 'bg-[#F8F8F6] border border-[#E4E4E0] text-[#0A0A0A] hover:bg-[#F0F0ED]'
                            }`}
                          >
                            {rf} ({count})
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-sm font-bold text-[#0A0A0A]">UN Sustainable Development Goals (SDGs)</h3>
                      {sdg !== 'all' && (
                        <button
                          type="button"
                          onClick={() => setSdg('all')}
                          className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                        >
                          Show all
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {sdgList.map((s) => {
                        const active = sdg === s.code
                        return (
                          <button
                            key={s.code}
                            type="button"
                            onClick={() => setSdg(active ? 'all' : s.code)}
                            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0F2460] text-white'
                                : 'bg-[#F8F8F6] border border-[#E4E4E0] text-[#0A0A0A] hover:bg-[#F0F0ED]'
                            }`}
                          >
                            {s.code}: {s.title}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-xl font-bold text-[#0A0A0A]">
                  Researcher Directory Results
                </h2>
                <p className="text-sm text-[#52525B] mt-0.5" aria-live="polite">
                  Showing {results.length} of {researchers.length} researchers
                  {faculty !== 'all' && ` · Faculty of ${faculty}`}
                  {department !== 'all' && ` · Dept. of ${department}`}
                  {initialLetter !== 'all' && ` · Initial "${initialLetter}"`}
                  {researchField !== 'all' && ` · ${researchField}`}
                  {sdg !== 'all' && ` · ${sdg}`}
                </p>
              </div>

              <div className="flex items-center gap-2 sm:w-56">
                <label htmlFor="rd-sort" className="text-xs font-semibold text-[#52525B] whitespace-nowrap">
                  Sort by:
                </label>
                <select
                  id="rd-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={fieldClass}
                >
                  <option value="name">Name (A–Z)</option>
                  <option value="faculty">Faculty</option>
                  <option value="rank">Academic rank</option>
                </select>
              </div>
            </div>

            {results.length === 0 ? (
              <div className="bg-white border border-[#E4E4E0] rounded p-10 text-center">
                <p className="text-base text-[#0A0A0A]">No researcher matches the selected criteria.</p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-sm font-semibold text-[#1D4ED8] hover:underline mt-2 cursor-pointer"
                >
                  Clear all search terms and filters
                </button>
              </div>
            ) : (
              <ul className="bg-white border border-[#E4E4E0] rounded divide-y divide-[#E4E4E0]">
                {results.map((r) => (
                  <li key={r.id} className="p-5 sm:p-6 hover:bg-[#F8F8F6]/60 transition-colors">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                      {/* Identity & Affiliation */}
                      <div className="lg:col-span-5 min-w-0">
                        <h3 className="text-lg font-bold text-[#0A0A0A] leading-snug">
                          <Link
                            to={`/information/researcher-database/${r.id}`}
                            className="hover:text-[#1D4ED8] hover:underline"
                          >
                            {r.name}
                          </Link>
                        </h3>
                        <p className="text-xs font-semibold text-[#1D4ED8] mt-1">
                          {r.rank} &middot; {r.degree}
                        </p>
                        <p className="text-sm text-[#52525B] mt-1.5">
                          Faculty of {r.faculty} &mdash; Dept. of {r.department}
                        </p>
                      </div>

                      {/* Research Field, Themes & Keywords */}
                      <div className="lg:col-span-5 space-y-1.5">
                        <div className="text-sm font-semibold text-[#0A0A0A]">
                          {r.researchField}
                        </div>
                        <p className="text-sm text-[#0A0A0A] leading-relaxed">
                          {r.themes.join(' · ')}
                        </p>
                        <p className="text-xs text-[#52525B]">
                          Keywords: {r.keywords.slice(0, 4).join(', ')}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="lg:col-span-2 flex flex-row lg:flex-col items-start lg:items-end justify-start gap-2.5">
                        <Link
                          to={`/information/researcher-database/${r.id}`}
                          className="btn-primary text-xs py-2 px-3.5 whitespace-nowrap"
                        >
                          View Profile <ArrowRight size={13} />
                        </Link>
                        <a
                          href={sintaUrl(r)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline py-1"
                        >
                          SINTA Profile <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
