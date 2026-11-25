import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'

// SAMPLE DATA. Replace with the real list of staff mobility activities from the International Office.
const activities = [
  {
    id: 1,
    title: 'Postdoctoral research on tropical coastal ecosystems',
    type: 'Postdoctoral',
    direction: 'Outbound',
    institution: 'Kyushu University',
    country: 'Japan',
    period: '2025, 6 months',
    unit: 'Faculty of Fisheries and Marine Science',
  },
  {
    id: 2,
    title: 'Short course on laboratory quality management',
    type: 'Short course',
    direction: 'Outbound',
    institution: 'Universiti Malaya',
    country: 'Malaysia',
    period: '2025, 2 weeks',
    unit: 'Faculty of Mathematics and Natural Sciences',
  },
  {
    id: 3,
    title: 'Paper presentation at an international conference on tropical agriculture',
    type: 'Seminar and conference',
    direction: 'Outbound',
    institution: 'Chiang Mai University',
    country: 'Thailand',
    period: '2025, 1 week',
    unit: 'Faculty of Agriculture',
  },
  {
    id: 4,
    title: 'Training on international journal publication',
    type: 'Training',
    direction: 'Outbound',
    institution: 'University of Melbourne',
    country: 'Australia',
    period: '2024, 3 weeks',
    unit: 'Research and Community Service Institute',
  },
  {
    id: 5,
    title: 'Visiting professor lectures on marine biotechnology',
    type: 'Visiting professor',
    direction: 'Inbound',
    institution: 'Seoul National University',
    country: 'South Korea',
    period: '2025, 2 weeks',
    unit: 'Faculty of Mathematics and Natural Sciences',
  },
  {
    id: 6,
    title: 'Guest lecture series on Southeast Asian archives',
    type: 'Visiting professor',
    direction: 'Inbound',
    institution: 'Leiden University',
    country: 'Netherlands',
    period: '2024, 1 week',
    unit: 'Faculty of Humanities',
  },
  {
    id: 7,
    title: 'Joint seminar on mangrove carbon monitoring',
    type: 'Seminar and conference',
    direction: 'Inbound',
    institution: 'Michigan State University',
    country: 'United States',
    period: '2025, 3 days',
    unit: 'Faculty of Forestry and Environmental Science',
  },
  {
    id: 8,
    title: 'Administrative staff training on international office services',
    type: 'Training',
    direction: 'Inbound',
    institution: 'Universiti Malaya',
    country: 'Malaysia',
    period: '2024, 1 week',
    unit: 'Office of International Affairs',
  },
]

const kinds = [
  { title: 'Postdoctoral', desc: 'Research appointments of several months at a partner university or institute after the doctorate.' },
  { title: 'Seminar and conference', desc: 'Presenting research abroad and hosting visiting speakers at UHO.' },
  { title: 'Training', desc: 'Skills training for lecturers and administrative staff, such as teaching methods, laboratory practice and university services.' },
  { title: 'Short course', desc: 'Intensive courses of one to four weeks at partner institutions.' },
  { title: 'Visiting professor', desc: 'Foreign lecturers and staff who come to UHO to teach, supervise and collaborate (inbound).' },
]

const directions = ['all', 'Outbound', 'Inbound']
const types = Array.from(new Set(activities.map((a) => a.type))).sort()

export default function StaffMobility() {
  const [direction, setDirection] = useState('all')
  const [type, setType] = useState('all')

  const rows = activities.filter(
    (a) => (direction === 'all' || a.direction === direction) && (type === 'all' || a.type === type)
  )

  return (
    <div>
      <PageBanner
        title="Staff Mobility"
        subtitle="International activities of UHO lecturers and staff, and of foreign lecturers and staff visiting UHO."
        breadcrumbs={['Academic Mobility', 'Staff Mobility']}
      />

      {/* Kinds of activity */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-4">
              Mobility for lecturers and staff
            </h2>
            <p className="text-base text-[#161618] leading-relaxed max-w-prose">
              Staff mobility covers the international activities of UHO lecturers and staff, such as
              postdoctoral research, seminars, training and short courses. It also includes foreign
              lecturers and staff who come to UHO as inbound visitors.
            </p>
          </div>
          <div className="lg:col-span-7">
            <dl className="space-y-6">
              {kinds.map((k) => (
                <div key={k.title}>
                  <dt className="text-lg font-bold text-[#161618]">{k.title}</dt>
                  <dd className="text-base text-[#161618] mt-1 leading-relaxed">{k.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Activity list */}
      <section className="section bg-white">
        <div className="container-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-3">Recent activities</h2>
          <p className="text-base text-[#161618] mb-8 max-w-2xl">
            Filter by direction and type of activity.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-5">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Direction">
              {directions.map((d) => {
                const active = direction === d
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDirection(d)}
                    aria-pressed={active}
                    className={`text-sm font-semibold px-4 py-2 rounded transition-colors ${
                      active
                        ? 'bg-[#0F2460] text-white'
                        : 'bg-[#F0F0ED] text-[#161618] hover:bg-[#E4E4E0]'
                    }`}
                  >
                    {d === 'all' ? 'All activities' : d === 'Outbound' ? 'Outbound (UHO staff abroad)' : 'Inbound (visitors to UHO)'}
                  </button>
                )
              })}
            </div>
            <div className="sm:ml-auto sm:w-60">
              <label htmlFor="sm-type" className="block text-sm font-semibold text-[#161618] mb-1">
                Type of activity
              </label>
              <select
                id="sm-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full text-sm bg-white border border-[#E4E4E0] rounded px-3 py-2 text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="all">All types</option>
                {types.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-[#F8F8F6] border-b border-[#E4E4E0] text-sm font-semibold text-[#545458]">
                    <th className="px-4 py-3">Activity</th>
                    <th className="px-4 py-3 hidden md:table-cell">Type</th>
                    <th className="px-4 py-3">Institution</th>
                    <th className="px-4 py-3 hidden sm:table-cell">Period</th>
                    <th className="px-4 py-3">Direction</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E4E0]">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center py-10 text-[#545458]">
                        No activity matches this filter.
                      </td>
                    </tr>
                  ) : (
                    rows.map((a) => (
                      <tr key={a.id} className="hover:bg-[#F8F8F6] transition-colors align-top">
                        <td className="px-4 py-3">
                          <span className="font-semibold text-[#161618] block">{a.title}</span>
                          <span className="text-[#545458] block mt-0.5">{a.unit}</span>
                        </td>
                        <td className="px-4 py-3 text-[#161618] hidden md:table-cell">{a.type}</td>
                        <td className="px-4 py-3 text-[#161618]">
                          {a.institution}
                          <span className="text-[#545458] block">{a.country}</span>
                        </td>
                        <td className="px-4 py-3 text-[#161618] hidden sm:table-cell">{a.period}</td>
                        <td className="px-4 py-3 font-semibold text-[#161618]">{a.direction}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-[#E4E4E0] text-sm text-[#545458] bg-[#F8F8F6]">
              Showing {rows.length} of {activities.length} activities
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#0F2460] text-white py-16">
        <div className="container-xl max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Planning a staff visit or hosting a guest?
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-8">
            The Office of International Affairs helps with invitation letters, agreements and arrangements for both outbound and inbound staff.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn-gold">
              Contact International Office <ArrowRight size={15} />
            </Link>
            <Link to="/academic-mobility" className="btn-ghost-white">
              Student mobility
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
