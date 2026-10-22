import PageBanner from '../../components/PageBanner'
import { BookOpen, Music, Users, Calendar, Award } from 'lucide-react'

const levels = [
  { level: 'Beginner (A1-A2)', duration: '8 Weeks', hours: '80 Hours', desc: 'Basic conversation, greetings, daily activities, simple sentences' },
  { level: 'Intermediate (B1-B2)', duration: '8 Weeks', hours: '80 Hours', desc: 'Complex conversations, reading news, writing essays, grammar mastery' },
  { level: 'Advanced (C1-C2)', duration: '6 Weeks', hours: '60 Hours', desc: 'Academic writing, literature analysis, professional communication, cultural nuance' },
]

const activities = [
  {
    icon: Music,
    title: 'Traditional Dance Workshop',
    desc: 'Learn Lulo, Tolaki war dance, and Buton palace ceremonies with local cultural masters.',
  },
  {
    icon: Users,
    title: 'Language Exchange Café',
    desc: 'Practice Indonesian with native speakers while teaching your language to UHO students.',
  },
  {
    icon: Calendar,
    title: 'Cultural Field Trips',
    desc: 'Visit Tolaki villages, traditional markets, Moramo waterfall, and Buton Sultanate heritage sites.',
  },
  {
    icon: Award,
    title: 'UKBI Certification Prep',
    desc: 'Preparation course for official Indonesian Language Proficiency Test (UKBI) certification.',
  },
]

const schedule = [
  { intake: 'Spring Session', dates: 'February - April 2027', registration: 'Open until January 15' },
  { intake: 'Summer Session', dates: 'June - August 2027', registration: 'Open until May 15' },
  { intake: 'Fall Session', dates: 'September - November 2027', registration: 'Open until August 15' },
]

const fees = [
  { program: 'Beginner Course (8 weeks)', fee: 'IDR 5.000.000', usd: '~ USD 330' },
  { program: 'Intermediate Course (8 weeks)', fee: 'IDR 5.500.000', usd: '~ USD 365' },
  { program: 'Advanced Course (6 weeks)', fee: 'IDR 4.500.000', usd: '~ USD 300' },
  { program: 'Private Tutoring (per hour)', fee: 'IDR 200.000', usd: '~ USD 13' },
]

export default function CultureBIPA() {
  return (
    <div>
      <PageBanner
        title="Indonesian Language & Culture (BIPA)"
        subtitle="Intensive Bahasa Indonesia courses for foreign speakers with cultural immersion in Southeast Sulawesi traditions."
        breadcrumbs={['Information', 'Culture (BIPA)']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              About BIPA Program
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Bahasa Indonesia untuk Penutur Asing (BIPA) is a structured language program combining classroom instruction with authentic cultural experiences in Kendari.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&q=80"
                alt="Indonesian Language Class"
                className="w-full h-80 object-cover rounded border border-[#E4E4E0]"
              />
            </div>
            <div className="lg:col-span-5 space-y-6">
              <div className="p-5 bg-white border border-[#E4E4E0] rounded">
                <div className="text-2xl font-bold text-[#1D4ED8] mb-1">200+</div>
                <div className="text-sm text-[#545458]">International students completed BIPA since 2020</div>
              </div>
              <div className="p-5 bg-white border border-[#E4E4E0] rounded">
                <div className="text-2xl font-bold text-[#1D4ED8] mb-1">3 Levels</div>
                <div className="text-sm text-[#545458]">Beginner to Advanced certification pathways</div>
              </div>
              <div className="p-5 bg-white border border-[#E4E4E0] rounded">
                <div className="text-2xl font-bold text-[#1D4ED8] mb-1">Cultural</div>
                <div className="text-sm text-[#545458]">Authentic immersion in Sulawesi Tenggara heritage</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Course Levels & Duration
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Three proficiency levels aligned with Common European Framework of Reference (CEFR).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {levels.map((lvl) => (
              <div key={lvl.level} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                <h3 className="text-lg font-bold text-[#161618] mb-4">
                  {lvl.level}
                </h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#545458]">Duration</span>
                    <span className="font-bold text-[#161618]">{lvl.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#545458]">Total Hours</span>
                    <span className="font-bold text-[#161618]">{lvl.hours}</span>
                  </div>
                </div>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {lvl.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Cultural Activities
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Beyond classroom learning, experience Indonesian culture through hands-on activities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {activities.map((act) => {
              const Icon = act.icon
              return (
                <div key={act.title} className="p-6 bg-white border border-[#E4E4E0] rounded text-center">
                  <div className="w-14 h-14 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-base font-bold text-[#161618] mb-2">
                    {act.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">
                Program Schedule & Intake
              </h2>
              <div className="space-y-4">
                {schedule.map((sch) => (
                  <div key={sch.intake} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                    <h3 className="text-base font-bold text-[#161618] mb-2">
                      {sch.intake}
                    </h3>
                    <div className="text-sm text-[#545458] mb-2">{sch.dates}</div>
                    <div className="text-xs font-semibold text-[#1D4ED8]">{sch.registration}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">
                Tuition Fees
              </h2>
              <div className="space-y-3">
                {fees.map((item) => (
                  <div key={item.program} className="p-5 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex justify-between items-center">
                    <div>
                      <div className="font-bold text-sm text-[#161618] mb-1">
                        {item.program}
                      </div>
                      <div className="text-xs text-[#545458]">{item.usd}</div>
                    </div>
                    <div className="text-lg font-bold text-[#1D4ED8]">
                      {item.fee}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded text-sm text-[#545458]">
                Fees include instructional materials, cultural activities, and UKBI exam registration. Accommodation not included.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
