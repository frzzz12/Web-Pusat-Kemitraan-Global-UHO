import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import { internationalPrograms, getProgram } from '../data/internationalPrograms'

export default function ProgramDetail() {
  const { slug } = useParams()
  const program = getProgram(slug)

  if (!program) {
    return (
      <div>
        <PageBanner
          title="Program not found"
          subtitle="The program you are looking for does not exist or has moved."
          breadcrumbs={['International Program']}
        />
        <section className="section bg-[#F8F8F6]">
          <div className="container-xl">
            <p className="text-base text-[#161618] mb-6">Choose one of the programs below.</p>
            <ul className="space-y-2">
              {internationalPrograms.map((p) => (
                <li key={p.slug}>
                  <Link to={`/international/${p.slug}`} className="text-[#1D4ED8] font-semibold hover:underline">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    )
  }

  const others = internationalPrograms.filter((p) => p.slug !== program.slug)

  return (
    <div>
      <PageBanner
        title={program.name}
        subtitle={program.tagline}
        breadcrumbs={['International Program', program.name]}
      />

      {/* About + at a glance */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-3">
              About {program.name}
            </h2>
            <p className="text-sm font-semibold text-[#545458] mb-6">{program.full}</p>
            <div className="space-y-4 text-base text-[#161618] leading-relaxed max-w-prose">
              {program.summary.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#161618] mb-5">Program at a glance</h3>
              <dl className="space-y-4">
                {program.glance.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-[#545458]">{label}</dt>
                    <dd className="text-base font-semibold text-[#161618] mt-0.5">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* What it covers */}
      <section className="section bg-white">
        <div className="container-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-10 max-w-2xl">
            What the program covers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8">
            {program.covers.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-bold text-[#161618] mb-2">{item.title}</h3>
                <p className="text-base text-[#161618] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + steps */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">Who can apply</h2>
            <ul className="space-y-3 text-base text-[#161618] leading-relaxed">
              {program.eligibility.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-[#1D4ED8] font-bold">&bull;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">How to join</h2>
            <ol className="list-decimal pl-6 space-y-3 text-base text-[#161618] leading-relaxed marker:font-bold marker:text-[#1D4ED8]">
              {program.steps.map((step) => (
                <li key={step} className="pl-2">{step}</li>
              ))}
            </ol>
            <p className="text-sm text-[#545458] mt-6 max-w-prose">
              Dates, quotas and the latest requirements are announced by the Office of International Affairs for each intake.
            </p>
          </div>
        </div>
      </section>

      {/* Other programs */}
      <section className="section bg-white">
        <div className="container-xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-8 max-w-2xl">
            More international programs
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
            {others.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/international/${p.slug}`}
                  className="text-base font-semibold text-[#1D4ED8] hover:underline"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-[#0F2460] text-white py-16">
        <div className="container-xl max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ask about {program.name}
          </h2>
          <p className="text-white/80 text-base leading-relaxed mb-8">
            The Office of International Affairs can confirm the schedule, quota and documents for this program.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/contact" className="btn-gold">
              Contact International Office <ArrowRight size={15} />
            </Link>
            <Link to="/international" className="btn-ghost-white">
              All programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
