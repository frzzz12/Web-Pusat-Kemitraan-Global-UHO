import PageBanner from '../components/PageBanner'
import { ArrowRight, Globe2, GraduationCap, Users, Award, CheckCircle2, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { internationalPrograms } from '../data/internationalPrograms'

const programs = [
  {
    title: 'Degree Seeking Program',
    category: 'Bachelor & Master',
    desc: 'Program gelar penuh untuk mahasiswa internasional jenjang S1 dan S2 dengan instruksi berbahasa Inggris di fakultas pilihan.',
    duration: '4 Tahun (S1) / 2 Tahun (S2)',
    intake: 'September & Februari',
    features: ['Full English Instruction', 'International Student Support', 'Scholarship Available', 'Research Opportunities'],
  },
  {
    title: 'Exchange Student Program',
    category: 'Short-term Mobility',
    desc: 'Program pertukaran pelajar semester pendek (1-2 semester) untuk mahasiswa dari universitas mitra dengan sistem transfer kredit.',
    duration: '1-2 Semester',
    intake: 'September & Februari',
    features: ['Credit Transfer', 'Cultural Immersion', 'Buddy System', 'Campus Housing'],
  },
  {
    title: 'Indonesian Language Program (BIPA)',
    category: 'Language & Culture',
    desc: 'Kursus intensif Bahasa Indonesia untuk Penutur Asing dengan pengenalan budaya Sulawesi Tenggara dan sertifikat kompetensi.',
    duration: '4-12 Minggu',
    intake: 'Flexible Schedule',
    features: ['Beginner to Advanced', 'Cultural Activities', 'Field Trips', 'Certificate Issued'],
  },
  {
    title: 'Summer/Winter School',
    category: 'Short Course',
    desc: 'Program akademik pendek bertema riset maritim, biodiversitas Wallacea, dan pembangunan berkelanjutan pesisir tropis.',
    duration: '2-4 Minggu',
    intake: 'Juni & Desember',
    features: ['Research Focus', 'Lab Access', 'Expert Lectures', 'Field Research'],
  },
]

const admissionSteps = [
  {
    step: '1',
    title: 'Submit Online Application',
    desc: 'Complete application form via UHO International Portal with required documents (passport, transcript, motivation letter).',
  },
  {
    step: '2',
    title: 'Document Verification',
    desc: 'Office of International Affairs reviews all submitted documents and verifies academic eligibility.',
  },
  {
    step: '3',
    title: 'Admission Decision',
    desc: 'Acceptance notification sent via email within 2-4 weeks with official Letter of Acceptance (LoA).',
  },
  {
    step: '4',
    title: 'Visa & Arrival',
    desc: 'Apply for student visa (KITAS) with LoA, arrange accommodation, and attend pre-arrival orientation.',
  },
]

const benefits = [
  { icon: Globe2, title: 'English-Taught Programs', desc: 'Selected courses delivered in English across 8 faculties' },
  { icon: GraduationCap, title: 'Research Excellence', desc: 'Access to marine science labs and Wallacea biodiversity center' },
  { icon: Users, title: 'International Community', desc: 'Students from 12+ countries with dedicated support staff' },
  { icon: Award, title: 'Affordable Tuition', desc: 'Competitive fees with scholarship opportunities for qualified students' },
]

export default function International() {
  return (
    <div>
      <PageBanner
        title="International Programs"
        subtitle="Discover academic opportunities for international students at Universitas Halu Oleo — degree programs, exchange mobility, and cultural immersion in Southeast Sulawesi."
        breadcrumbs={['International']}
      />

      {/* Program rooms */}
      <section className="section bg-[#FFFFFF]">
        <div className="container-xl">
          <div className="max-w-2xl mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              UHO international programs
            </h2>
            <p className="text-base text-[#161618] mt-3 leading-relaxed">
              Open a program to see what it covers, who can apply and how to join.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {internationalPrograms.map((p) => (
              <div key={p.slug}>
                <h3 className="text-lg font-bold text-[#161618]">
                  <Link to={`/international/${p.slug}`} className="hover:text-[#1D4ED8] hover:underline">
                    {p.name}
                  </Link>
                </h3>
                <p className="text-base text-[#161618] mt-2 leading-relaxed">{p.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose UHO */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Why Study at UHO?
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Gateway to Eastern Indonesia's maritime heritage, tropical biodiversity research, and authentic cultural experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="p-6 bg-white border border-[#E4E4E0] rounded">
                  <div className="w-12 h-12 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-base font-bold text-[#161618] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Programs Offered */}
      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Available Programs for International Students
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Choose from degree-seeking, exchange, language programs, or short-term academic courses tailored to your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((prog) => (
              <div key={prog.title} className="p-6 sm:p-8 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-2">
                    {prog.category}
                  </div>
                  <h3 className="text-lg font-bold text-[#161618] mb-3 leading-snug">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed mb-6">
                    {prog.desc}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6 pt-4 border-t border-[#E4E4E0]">
                    <div>
                      <div className="text-xs text-[#545458] mb-1">Duration</div>
                      <div className="text-sm font-bold text-[#161618]">{prog.duration}</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#545458] mb-1">Intake Period</div>
                      <div className="text-sm font-bold text-[#161618]">{prog.intake}</div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {prog.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-[#545458]">
                        <CheckCircle2 size={13} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className="btn-primary w-full text-xs"
                >
                  Learn More & Apply <ArrowRight size={13} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Application Process
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Four-step streamlined admission procedure from application submission to campus arrival.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((item) => (
              <div key={item.step} className="p-6 bg-white border border-[#E4E4E0] rounded">
                <div className="w-10 h-10 bg-[#0F2460] text-[#FACC15] rounded flex items-center justify-center text-lg font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-[#161618] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-[#0F2460] text-white py-16">
        <div className="container-xl text-center max-w-2xl mx-auto">
          <Calendar size={40} className="text-[#FACC15] mx-auto mb-4" />
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8">
            Applications for September 2027 intake are now open. Submit your documents online and join our international student community.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn-gold">
              Apply Now <ArrowRight size={15} />
            </Link>
            <Link to="/faq" className="btn-ghost-white">
              View FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
