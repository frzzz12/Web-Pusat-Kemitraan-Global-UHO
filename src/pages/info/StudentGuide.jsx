import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { FileText, Home, CreditCard, Smartphone, Briefcase, Calendar, ArrowRight } from 'lucide-react'

const essentials = [
  {
    icon: FileText,
    title: 'Registration & Documents',
    items: [
      'Complete online registration within 7 days of arrival',
      'Submit passport copy and acceptance letter to International Office',
      'Obtain student ID card from Academic Affairs Office',
      'Register biometric data for campus access control',
    ],
  },
  {
    icon: CreditCard,
    title: 'Banking & Finance',
    items: [
      'Open bank account at BRI or Mandiri campus branch (passport required)',
      'ATMs located in Student Union Building and main library',
      'Monthly living cost estimate: IDR 3-4 million (USD 200-270)',
      'Credit cards accepted at major stores; cash preferred for local markets',
    ],
  },
  {
    icon: Smartphone,
    title: 'Mobile & Internet',
    items: [
      'Buy SIM card at campus telecom booth (Telkomsel, XL, Indosat)',
      'Data plan recommendation: 20-30 GB/month (IDR 100-150k)',
      'Free campus Wi-Fi with student credentials',
      'WhatsApp primary communication tool in Indonesia',
    ],
  },
  {
    icon: Home,
    title: 'Housing & Accommodation',
    items: [
      'On-campus dormitory: IDR 500k-1 million/month (shared room)',
      'Off-campus apartments: IDR 1.5-3 million/month (private studio)',
      'International Office assists with initial housing arrangements',
      'Utilities (electricity, water) typically included in dorm fees',
    ],
  },
]

const academic = [
  { title: 'Class Schedule', desc: 'Courses run Monday-Friday, 7:30 AM - 5:00 PM. Check SIAKAD portal for timetable and room assignments.' },
  { title: 'Attendance Policy', desc: 'Minimum 75% attendance required. Notify faculty office in advance for absences due to illness or emergency.' },
  { title: 'Grading System', desc: 'A (4.0) to E (0.0) scale. Passing grade is C (2.0). Mid-term and final exams account for 60-70% of total grade.' },
  { title: 'Academic Advisor', desc: 'Assigned faculty advisor assists with course selection, credit transfer, and academic progress monitoring.' },
  { title: 'Library Access', desc: 'Student ID grants 24/7 online database access. Physical library open Mon-Sat 8 AM - 9 PM.' },
  { title: 'Exam Period', desc: 'Mid-term exams (Week 8), Final exams (Week 16). Special arrangements for religious observances available.' },
]

const practical = [
  { icon: Briefcase, title: 'Part-time Work', desc: 'Student visa holders can work on-campus up to 20 hours/week with university permission. Off-campus employment restricted.' },
  { icon: Calendar, title: 'Academic Calendar', desc: 'Fall semester (Sep-Jan), Spring semester (Feb-Jun). Registration opens 2 weeks before term start.' },
]

export default function StudentGuide() {
  return (
    <div>
      <PageBanner
        title="Student Guide for International Students"
        subtitle="Essential information on registration, accommodation, finances, and daily life to help you settle into UHO smoothly."
        breadcrumbs={['Information', 'Student Guide']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              First Steps After Arrival
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Complete these essential tasks within your first week on campus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {essentials.map((section) => {
              const Icon = section.icon
              return (
                <div key={section.title} className="p-6 bg-white border border-[#E4E4E0] rounded">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center flex-shrink-0">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base font-bold text-[#161618]">
                      {section.title}
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-[#545458]">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#1D4ED8] font-bold mt-0.5">&bull;</span>
                        <span className="flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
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
              Academic Policies & Procedures
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Understand UHO academic regulations and expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {academic.map((item) => (
              <div key={item.title} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                <h3 className="text-base font-bold text-[#161618] mb-2">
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

      <section className="section-sm bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {practical.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="p-8 bg-white border border-[#E4E4E0] rounded">
                  <div className="w-12 h-12 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-[#161618] mb-3">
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

      <section className="section-sm bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Looking for a supervisor or research partner?
            </h2>
            <p className="text-base text-[#161618] mt-3 leading-relaxed">
              Search UHO professors and associate professors by name, research theme or department,
              then open their SINTA profile.
            </p>
          </div>
          <Link to="/information/researcher-database" className="btn-primary whitespace-nowrap">
            Open Researcher Database <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  )
}
