import PageBanner from '../../components/PageBanner'
import { GraduationCap, BookOpen, Microscope, Globe2 } from 'lucide-react'

const faculties = [
  {
    name: 'Faculty of Engineering',
    icon: Microscope,
    programs: [
      { name: 'Civil Engineering', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Computer Science', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Mining Engineering', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Environmental Engineering', level: 'Bachelor', language: 'Indonesian' },
    ],
  },
  {
    name: 'Faculty of Marine Science & Fisheries',
    icon: Globe2,
    programs: [
      { name: 'Marine Science', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Aquaculture', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Fisheries Product Technology', level: 'Bachelor', language: 'Indonesian' },
    ],
  },
  {
    name: 'Faculty of Economics & Business',
    icon: BookOpen,
    programs: [
      { name: 'Management', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Accounting', level: 'Bachelor', language: 'Indonesian/English' },
      { name: 'Economics Development', level: 'Bachelor', language: 'Indonesian' },
    ],
  },
  {
    name: 'Faculty of Medicine',
    icon: GraduationCap,
    programs: [
      { name: 'Medical Doctor Program', level: 'Bachelor + Profession', language: 'Indonesian' },
      { name: 'Nursing Science', level: 'Bachelor', language: 'Indonesian' },
      { name: 'Public Health', level: 'Bachelor', language: 'Indonesian/English' },
    ],
  },
]

const features = [
  { title: 'English-Taught Courses', desc: 'Selected programs offer English instruction tracks for international students in Engineering, Marine Science, and Business.' },
  { title: 'Research Facilities', desc: 'Access to marine biology labs, mining simulation centers, and biodiversity research stations across Sulawesi Tenggara.' },
  { title: 'Industry Partnership', desc: 'Internship and co-op programs with nickel mining companies, aquaculture enterprises, and regional government agencies.' },
  { title: 'Credit Transfer System', desc: 'ECTS-compatible credit system enabling seamless mobility with European and Asian partner universities.' },
]

export default function StudyProgram() {
  return (
    <div>
      <PageBanner
        title="Study Programs for International Students"
        subtitle="Explore bachelor and master degree programs available in English or with English support across eight faculties."
        breadcrumbs={['Information', 'Study Program']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Academic Programs by Faculty
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Undergraduate and graduate programs with international student admission pathways.
            </p>
          </div>

          <div className="space-y-6">
            {faculties.map((fac) => {
              const Icon = fac.icon
              return (
                <div key={fac.name} className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
                  <div className="p-6 bg-[#F8F8F6] border-b border-[#E4E4E0] flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center flex-shrink-0">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#161618]">
                      {fac.name}
                    </h3>
                  </div>
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {fac.programs.map((prog) => (
                        <div key={prog.name} className="p-4 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                          <div className="font-bold text-sm text-[#161618] mb-1">
                            {prog.name}
                          </div>
                          <div className="text-xs text-[#545458] mb-2">
                            {prog.level}
                          </div>
                          <div className="text-xs text-[#1D4ED8] font-semibold">
                            {prog.language}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Program Features
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              What makes studying at UHO unique for international students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feat) => (
              <div key={feat.title} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                <h3 className="text-base font-bold text-[#161618] mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
