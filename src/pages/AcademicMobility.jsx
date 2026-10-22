import PageBanner from '../components/PageBanner'
import { ArrowRight, Users, Globe, BookOpen, Award, Plane, FileText, Calendar, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const mobilityTypes = [
  {
    icon: Plane,
    title: 'Outbound Mobility',
    category: 'UHO Students Going Abroad',
    desc: 'Credit-earning semester exchange, research internships, and joint degree programs at partner universities in Asia, Europe, and Australia.',
    opportunities: [
      'Semester Exchange (1-2 semesters)',
      'Research Internship (3-6 months)',
      'Summer/Winter School',
      'Joint/Double Degree Program',
    ],
    link: '#outbound',
  },
  {
    icon: Users,
    title: 'Inbound Mobility',
    category: 'International Students to UHO',
    desc: 'Welcome international students from partner institutions for academic exchange, research collaboration, and cultural immersion programs.',
    opportunities: [
      'Exchange Student Program',
      'Research Collaboration',
      'Indonesian Language Course',
      'Field Study & Service Learning',
    ],
    link: '#inbound',
  },
]

const partnerRegions = [
  { region: 'Asia Pacific', count: 18, countries: 'Malaysia, Thailand, Japan, South Korea, Australia' },
  { region: 'Europe', count: 7, countries: 'Germany, Netherlands, United Kingdom, France' },
  { region: 'Americas', count: 3, countries: 'United States, Brazil, Mexico' },
]

const outboundSteps = [
  {
    step: 'Eligibility Check',
    desc: 'Minimum GPA 3.00, completed 2 semesters, enrolled as active student at UHO.',
  },
  {
    step: 'Partner Selection',
    desc: 'Choose destination university from bilateral agreement list with course compatibility.',
  },
  {
    step: 'Application Submit',
    desc: 'Submit application via International Office with transcript, motivation letter, and recommendation.',
  },
  {
    step: 'Nomination & Acceptance',
    desc: 'UHO nominates you to partner university. Wait for official acceptance letter (LoA).',
  },
  {
    step: 'Pre-Departure Prep',
    desc: 'Attend orientation, apply visa, arrange accommodation, register learning agreement.',
  },
  {
    step: 'Study Abroad & Return',
    desc: 'Complete courses abroad, obtain transcript, and process credit transfer upon return.',
  },
]

const inboundServices = [
  { title: 'Airport Pickup', desc: 'Free shuttle service from Haluoleo Airport to campus accommodation.' },
  { title: 'Orientation Program', desc: 'Cultural introduction, campus tour, and administrative registration support.' },
  { title: 'Buddy System', desc: 'Paired with Indonesian student mentor for daily assistance and friendship.' },
  { title: 'Academic Advising', desc: 'Course selection guidance and credit transfer documentation.' },
  { title: 'Visa Extension Help', desc: 'Support for KITAS renewal and immigration reporting (IMTA/STM).' },
  { title: 'Cultural Activities', desc: 'Field trips to Wakatobi, traditional dance workshops, and local community visits.' },
]

const testimonials = [
  {
    name: 'Marie Dubois',
    university: 'University of Lyon, France',
    program: 'Marine Biology Exchange',
    quote: 'Research experience at UHO marine lab opened my perspective on coral reef conservation. The local community warmth made me feel at home.',
    duration: 'Spring 2026',
  },
  {
    name: 'Kenji Yamamoto',
    university: 'Kyushu University, Japan',
    program: 'Sustainable Mining Research',
    quote: 'UHO faculty expertise in nickel processing and environmental reclamation is world-class. Great opportunity for fieldwork in real mining sites.',
    duration: 'Fall 2025',
  },
]

export default function AcademicMobility() {
  return (
    <div>
      <PageBanner
        title="Academic Mobility Programs"
        subtitle="International student exchange, research collaboration, and credit transfer partnerships connecting UHO with leading universities worldwide."
        breadcrumbs={['Academic Mobility']}
      />

      {/* Mobility Overview */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Two-Way Mobility Pathways
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Facilitating international academic exchange through outbound and inbound programs with credit recognition frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mobilityTypes.map((type) => {
              const Icon = type.icon
              return (
                <div key={type.title} className="p-8 bg-white border border-[#E4E4E0] rounded">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center flex-shrink-0">
                      <Icon size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-[#1D4ED8] mb-1">
                        {type.category}
                      </div>
                      <h3 className="text-xl font-bold text-[#161618] mb-2">
                        {type.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-[#545458] leading-relaxed mb-6">
                    {type.desc}
                  </p>

                  <div className="mb-6 pt-4 border-t border-[#E4E4E0]">
                    <div className="text-xs font-bold text-[#161618] uppercase tracking-wider mb-3">
                      Program Options
                    </div>
                    <ul className="space-y-2">
                      {type.opportunities.map((opp) => (
                        <li key={opp} className="flex items-start gap-2 text-sm text-[#545458]">
                          <CheckCircle2 size={14} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                          <span>{opp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={type.link}
                    className="btn-primary w-full text-xs"
                  >
                    Explore Details <ArrowRight size={13} />
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Partner Network */}
      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-4">
                Global Partner Network
              </h2>
              <p className="text-sm sm:text-base text-[#545458] leading-relaxed mb-6">
                UHO maintains active bilateral agreements with 28+ universities across three continents, enabling seamless credit transfer and joint research initiatives.
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-[#E4E4E0]">
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">28+</div>
                  <div className="text-xs text-[#545458] mt-1">Partner Universities</div>
                </div>
                <div className="h-10 w-px bg-[#E4E4E0]" />
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">12</div>
                  <div className="text-xs text-[#545458] mt-1">Countries</div>
                </div>
                <div className="h-10 w-px bg-[#E4E4E0]" />
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">150+</div>
                  <div className="text-xs text-[#545458] mt-1">Students Exchanged</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-4">
                {partnerRegions.map((region) => (
                  <div key={region.region} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-bold text-[#161618]">{region.region}</h3>
                      <span className="text-xs font-semibold text-[#1D4ED8] bg-[#EFF6FF] px-2.5 py-1 rounded">
                        {region.count} Partners
                      </span>
                    </div>
                    <p className="text-sm text-[#545458]">{region.countries}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Outbound Process */}
      <section id="outbound" className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Outbound Mobility Application Steps
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Complete procedure for UHO students applying for semester exchange or research mobility abroad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {outboundSteps.map((item, index) => (
              <div key={item.step} className="p-6 bg-white border border-[#E4E4E0] rounded">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#0F2460] text-[#FACC15] rounded flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#161618]">
                    {item.step}
                  </h3>
                </div>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-[#EFF6FF] border border-[#BFDBFE] rounded">
            <div className="flex items-start gap-3">
              <FileText size={20} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#161618] mb-1">
                  Application Deadline
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed">
                  Fall semester mobility: March 31 &bull; Spring semester mobility: September 30. Submit complete documents at least 4 months before departure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inbound Services */}
      <section id="inbound" className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Inbound Student Support Services
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Comprehensive assistance from arrival to departure ensuring smooth integration into academic and social life at UHO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {inboundServices.map((svc) => (
              <div key={svc.title} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                <h3 className="text-base font-bold text-[#161618] mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Exchange Student Experiences
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Hear from international students who completed their academic mobility at UHO.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testi) => (
              <div key={testi.name} className="p-8 bg-white border border-[#E4E4E0] rounded">
                <div className="text-4xl text-[#1D4ED8] mb-4">&ldquo;</div>
                <p className="text-base text-[#161618] leading-relaxed mb-6 italic">
                  {testi.quote}
                </p>
                <div className="pt-4 border-t border-[#E4E4E0]">
                  <div className="font-bold text-[#161618] text-sm">{testi.name}</div>
                  <div className="text-xs text-[#545458] mt-1">{testi.university}</div>
                  <div className="text-xs text-[#1D4ED8] font-semibold mt-2">
                    {testi.program} &bull; {testi.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0F2460] text-white py-16">
        <div className="container-xl text-center max-w-2xl mx-auto">
          <Globe size={40} className="text-[#FACC15] mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Start Your Exchange Journey
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8">
            Contact the Office of International Affairs for personalized guidance on partner university selection and application procedures.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn-gold">
              Contact International Office <ArrowRight size={15} />
            </Link>
            <Link to="/partnership" className="btn-ghost-white">
              View Partner Universities
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
