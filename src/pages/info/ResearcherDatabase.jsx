import { useState } from 'react'
import { Search, RotateCcw, ExternalLink, ChevronDown } from 'lucide-react'
import PageBanner from '../../components/PageBanner'
import { researchers, sintaUrl } from '../../data/researchers'

const faculties = Array.from(new Set(researchers.map((r) => r.faculty))).sort()
const ranks = ['Professor', 'Associate Professor']

const fieldClass =
  'w-full text-sm bg-white border border-[#E4E4E0] rounded px-3 py-2 text-[#161618] focus:outline-none focus:border-[#1D4ED8]'

export default function ResearcherDatabase() {
  const [query, setQuery] = useState('')
  const [faculty, setFaculty] = useState('all')
  const [rank, setRank] = useState('all')
  const [openId, setOpenId] = useState(null)

  const q = query.trim().toLowerCase()
  const results = researchers
    .filter((r) => {
      if (faculty !== 'all' && r.faculty !== faculty) return false
      if (rank !== 'all' && r.rank !== rank) return false
      if (!q) return true
      return (
        r.name.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.faculty.toLowerCase().includes(q) ||
        r.themes.some((t) => t.toLowerCase().includes(q))
      )
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  const hasFilters = q !== '' || faculty !== 'all' || rank !== 'all'
  const reset = () => {
    setQuery('')
    setFaculty('all')
    setRank('all')
  }

  return (
    <div>
      <PageBanner
        title="Researcher Database"
        subtitle="Find UHO professors and associate professors by name, research theme or department."
        breadcrumbs={['Information', 'Researcher Database']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Find a supervisor or research partner
            </h2>
            <p className="text-base text-[#161618] mt-3 leading-relaxed">
              Each profile links to the researcher&apos;s SINTA page, where publications and research
              records are kept up to date.
            </p>
          </div>

          {/* Search and filters */}
          <div className="space-y-3 mb-6">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#808085]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by keyword: name, research theme, department"
                aria-label="Search researchers"
                className="w-full pl-10 pr-4 py-3 text-base bg-white border border-[#E4E4E0] rounded text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div>
                <label htmlFor="rd-faculty" className="block text-sm font-semibold text-[#161618] mb-1">
                  Faculty
                </label>
                <select
                  id="rd-faculty"
                  value={faculty}
                  onChange={(e) => setFaculty(e.target.value)}
                  className={fieldClass}
                >
                  <option value="all">All faculties</option>
                  {faculties.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="rd-rank" className="block text-sm font-semibold text-[#161618] mb-1">
                  Academic rank
                </label>
                <select
                  id="rd-rank"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  className={fieldClass}
                >
                  <option value="all">Professor and Associate Professor</option>
                  {ranks.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] hover:underline py-2"
                  >
                    <RotateCcw size={14} /> Reset search and filters
                  </button>
                )}
              </div>
            </div>
          </div>

          <p className="text-sm text-[#545458] mb-3" aria-live="polite">
            Showing {results.length} of {researchers.length} researchers
          </p>

          {/* Results */}
          {results.length === 0 ? (
            <div className="bg-white border border-[#E4E4E0] rounded p-10 text-center">
              <p className="text-base text-[#161618]">No researcher matches your search.</p>
              <button
                type="button"
                onClick={reset}
                className="text-sm font-semibold text-[#1D4ED8] hover:underline mt-2"
              >
                Clear search and filters
              </button>
            </div>
          ) : (
            <ul className="bg-white border border-[#E4E4E0] rounded divide-y divide-[#E4E4E0]">
              {results.map((r) => {
                const isOpen = openId === r.id
                return (
                  <li key={r.id} className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-lg font-bold text-[#161618] leading-snug">{r.name}</h3>
                        <p className="text-sm text-[#545458] mt-1">
                          {r.rank} &middot; {r.department}, Faculty of {r.faculty}
                        </p>
                        <p className="text-base text-[#161618] mt-3">{r.themes.join(', ')}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenId(isOpen ? null : r.id)}
                        aria-expanded={isOpen}
                        aria-controls={`rd-more-${r.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline flex-shrink-0"
                      >
                        {isOpen ? 'View less' : 'View more'}
                        <ChevronDown
                          size={15}
                          className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div id={`rd-more-${r.id}`} className="mt-5 bg-[#F8F8F6] rounded p-5 space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-[#545458]">Research summary</h4>
                          <p className="text-base text-[#161618] mt-1 leading-relaxed">{r.summary}</p>
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#545458]">Research themes</h4>
                          <p className="text-base text-[#161618] mt-1">{r.themes.join(', ')}</p>
                        </div>
                        <a
                          href={sintaUrl(r)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-xs inline-flex"
                        >
                          Open SINTA profile <ExternalLink size={13} />
                        </a>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
