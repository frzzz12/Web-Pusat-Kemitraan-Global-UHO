import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageBanner from '../../components/PageBanner'

const emergencyNumbers = [
  { name: 'National emergency number', number: '112', note: 'Police, fire and medical, free of charge' },
  { name: 'Ambulance', number: '119', note: 'Emergency medical services' },
  { name: 'Police', number: '110', note: 'Crime and safety' },
]

const hospitals = [
  { name: 'RSUD Bahteramas', desc: 'The provincial general hospital of Southeast Sulawesi in Kendari, with emergency and specialist services.' },
  { name: 'RS Bhayangkara Kendari', desc: 'A general hospital in Kendari with emergency and outpatient care.' },
  { name: 'RS Santa Anna Kendari', desc: 'A private general hospital in Kendari with inpatient and outpatient services.' },
]

const services = [
  { title: 'Campus health center', desc: 'A medical clinic with general practitioners, emergency care and free health checkups for international students. Confirm the current opening hours with the Office of International Affairs.' },
  { title: 'Health insurance', desc: 'International students must hold health insurance for the whole stay. UHO offers a group insurance plan, and you may also use international insurance that covers Indonesia.' },
  { title: 'Referral to hospitals', desc: 'For conditions the campus unit cannot treat, staff will refer you to a hospital in Kendari and can arrange transport and a Bahasa Indonesia or English companion.' },
  { title: 'Mental health and wellbeing', desc: 'Counselling support is available through the student affairs office. Moving to a new country is hard; reach out early.' },
]

const tips = [
  'Bring a supply of any regular medication, together with a doctor\'s letter in English.',
  'Check which vaccinations are recommended before you travel and keep your vaccination record with you.',
  'Drink bottled or boiled water, and keep your insurance card and passport copy in your bag.',
  'Save the emergency numbers and the address of your dormitory in your phone.',
]

export default function HealthCare() {
  return (
    <div>
      <PageBanner
        title="Health Care"
        subtitle="Where to get medical help, how health insurance works and who to call in an emergency."
        breadcrumbs={['Information', 'Campus Life', 'Health Care']}
      />

      {/* Emergency numbers */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-4">In an emergency</h2>
            <p className="text-base text-[#161618] leading-relaxed max-w-prose">
              Call the national emergency number first, then tell the Office of International Affairs or
              your dormitory staff so that someone can come to help you.
            </p>
          </div>
          <div className="lg:col-span-7 space-y-3">
            {emergencyNumbers.map((e) => (
              <div key={e.name} className="bg-white rounded p-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#161618]">{e.name}</h3>
                  <p className="text-sm text-[#545458] mt-0.5">{e.note}</p>
                </div>
                <a
                  href={`tel:${e.number}`}
                  className="text-3xl font-bold text-[#1D4ED8] hover:underline tabular-nums"
                  aria-label={`Call ${e.name} ${e.number}`}
                >
                  {e.number}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-white">
        <div className="container-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-10 max-w-2xl">
            Health services for students
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {services.map((s) => (
              <div key={s.title}>
                <h3 className="text-lg font-bold text-[#161618] mb-2">{s.title}</h3>
                <p className="text-base text-[#161618] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hospitals */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-4">Hospitals in Kendari</h2>
            <p className="text-base text-[#161618] leading-relaxed max-w-prose">
              These hospitals are the ones most students use. Ask the International Office to confirm
              the current address and hours before you go.
            </p>
          </div>
          <div className="lg:col-span-7">
            <dl className="space-y-6">
              {hospitals.map((h) => (
                <div key={h.name}>
                  <dt className="text-lg font-bold text-[#161618]">{h.name}</dt>
                  <dd className="text-base text-[#161618] mt-1 leading-relaxed">{h.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="section bg-white">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">Before you arrive</h2>
          </div>
          <ul className="lg:col-span-7 space-y-4 text-base text-[#161618] leading-relaxed">
            {tips.map((t) => (
              <li key={t} className="flex items-start gap-3">
                <span className="text-[#1D4ED8] font-bold">&bull;</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F2460] text-white py-16">
        <div className="container-xl max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Need medical support?</h2>
          <p className="text-white/80 text-base leading-relaxed mb-8">
            Write to the Office of International Affairs and we will help you find the right clinic or hospital.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn-gold">
              Contact International Office <ArrowRight size={15} />
            </Link>
            <Link to="/information/campus-life" className="btn-ghost-white">
              Back to Campus Life
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
