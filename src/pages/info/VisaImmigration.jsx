import PageBanner from '../../components/PageBanner'
import { FileCheck, Calendar, MapPin, AlertCircle, CheckCircle2 } from 'lucide-react'

const visaTypes = [
  {
    type: 'Student Visa (KITAS)',
    duration: '1 Year (Renewable)',
    purpose: 'Degree-seeking students enrolled in full-time program',
    requirements: [
      'Valid passport (min. 18 months validity)',
      'Official Letter of Acceptance (LoA) from UHO',
      'Health certificate from licensed physician',
      'Police clearance certificate from home country',
      'Proof of financial support (bank statement)',
      'Passport-size photos (4x6 cm, white background)',
    ],
    process: 'Apply at Indonesian Embassy/Consulate in home country before departure. Processing time: 2-4 weeks.',
  },
  {
    type: 'Limited Stay Visa (ITAS)',
    duration: '60-180 Days',
    purpose: 'Exchange students, research collaboration, short courses',
    requirements: [
      'Valid passport (min. 6 months validity)',
      'Invitation letter from UHO International Office',
      'Return flight ticket',
      'Travel insurance coverage',
      'Accommodation proof',
    ],
    process: 'Apply online via e-VOA portal or at Indonesian Embassy. Can be extended once in Indonesia through immigration office.',
  },
]

const immigration = [
  {
    step: 'Entry Reporting (STM)',
    deadline: 'Within 7 days of arrival',
    office: 'Immigration Office Kendari',
    desc: 'Report your arrival and residential address. Bring passport, visa, and accommodation proof.',
  },
  {
    step: 'Police Registration (SKTT)',
    deadline: 'Within 14 days of arrival',
    office: 'Kendari Police Department',
    desc: 'Obtain temporary residence permit from local police. UHO International Office assists with this process.',
  },
  {
    step: 'KITAS Pickup',
    deadline: 'After STM & SKTT completion',
    office: 'Immigration Office',
    desc: 'Collect residence permit card. Required for bank account opening and domestic travel.',
  },
  {
    step: 'Extension (if needed)',
    deadline: '30 days before expiry',
    office: 'Immigration Office + UHO',
    desc: 'Submit extension request with academic progress report and updated financial proof.',
  },
]

const important = [
  { icon: AlertCircle, title: 'Overstay Penalties', text: 'IDR 1 million fine per day. Keep track of visa expiration date and apply extension early.' },
  { icon: CheckCircle2, title: 'Re-entry Permit', text: 'Required for international travel during study period. Apply at immigration office 3-5 days before departure.' },
  { icon: MapPin, title: 'Address Changes', text: 'Notify International Office within 7 days if you change accommodation. Update required at immigration.' },
]

export default function VisaImmigration() {
  return (
    <div>
      <PageBanner
        title="Visa & Immigration Guide"
        subtitle="Complete information on student visa application, immigration procedures, and legal requirements for international students in Indonesia."
        breadcrumbs={['Information', 'Visa & Immigration']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Visa Types for International Students
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Choose the appropriate visa category based on your program duration and study purpose.
            </p>
          </div>

          <div className="space-y-6">
            {visaTypes.map((visa) => (
              <div key={visa.type} className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
                <div className="p-6 bg-[#0F2460] text-white">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{visa.type}</h3>
                      <p className="text-white/80 text-sm">{visa.purpose}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-white/70 mb-1">Valid Duration</div>
                      <div className="text-[#FACC15] font-bold">{visa.duration}</div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-sm font-bold text-[#161618] uppercase tracking-wider mb-4">
                    Required Documents
                  </h4>
                  <ul className="space-y-2 mb-6">
                    {visa.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[#545458]">
                        <CheckCircle2 size={14} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded">
                    <div className="flex items-start gap-3">
                      <FileCheck size={18} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[#161618] mb-1">Application Process</div>
                        <p className="text-sm text-[#545458]">{visa.process}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Post-Arrival Immigration Procedures
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Mandatory steps after entering Indonesia to legalize your stay and residence status.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {immigration.map((item, index) => (
              <div key={item.step} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-8 h-8 bg-[#0F2460] text-[#FACC15] rounded flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-[#161618] mb-1">
                      {item.step}
                    </h3>
                    <div className="text-xs text-[#1D4ED8] font-semibold mb-2">
                      {item.deadline} &bull; {item.office}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-[#161618]">
              Important Reminders
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {important.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="p-6 bg-white border border-[#E4E4E0] rounded">
                  <Icon size={24} className="text-[#1D4ED8] mb-3" />
                  <h3 className="text-base font-bold text-[#161618] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
