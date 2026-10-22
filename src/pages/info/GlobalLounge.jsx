import PageBanner from '../../components/PageBanner'
import { Coffee, Wifi, BookOpen, Monitor, Users, MapPin } from 'lucide-react'

const facilities = [
  { icon: Coffee, title: 'Refreshment Corner', desc: 'Free coffee, tea, and light snacks available throughout the day' },
  { icon: Wifi, title: 'High-Speed Internet', desc: 'Dedicated fiber connection with printing and scanning services' },
  { icon: BookOpen, title: 'Study Rooms', desc: 'Quiet individual desks and group discussion tables' },
  { icon: Monitor, title: 'Workstations', desc: 'Desktop computers with international keyboard layouts' },
  { icon: Users, title: 'Event Space', desc: 'Multi-purpose room for cultural programs and workshops' },
  { icon: MapPin, title: 'Information Desk', desc: 'Multilingual staff assistance for academic and daily inquiries' },
]

const services = [
  {
    title: 'Academic Support',
    items: [
      'Course registration guidance',
      'Credit transfer documentation',
      'Academic calendar and exam schedules',
      'Faculty contact directory',
    ],
  },
  {
    title: 'Daily Life Assistance',
    items: [
      'Accommodation recommendations',
      'Local transportation tips',
      'Banking and SIM card setup help',
      'Emergency contact information',
    ],
  },
  {
    title: 'Cultural Programs',
    items: [
      'Weekly language exchange sessions',
      'Traditional cooking classes',
      'Weekend excursion planning',
      'Festival celebration events',
    ],
  },
  {
    title: 'Immigration Services',
    items: [
      'Visa extension processing',
      'STM and SKTT registration',
      'Re-entry permit application',
      'Passport legalization support',
    ],
  },
]

const hours = [
  { day: 'Monday - Thursday', time: '08:00 - 16:00 WITA' },
  { day: 'Friday', time: '08:00 - 11:30 WITA' },
  { day: 'Saturday', time: 'Closed (Special events only)' },
  { day: 'Sunday & Holidays', time: 'Closed' },
]

export default function GlobalLounge() {
  return (
    <div>
      <PageBanner
        title="Global Lounge Destination"
        subtitle="Dedicated hub for international student services, cultural exchange, and daily support at the heart of UHO campus."
        breadcrumbs={['Information', 'Global Lounge']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Your Home Away from Home
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              The Global Lounge is a welcoming space designed exclusively for international students to study, socialize, and access support services in one convenient location.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <div className="bg-white border border-[#E4E4E0] rounded overflow-hidden mb-6">
                <img
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                  alt="Global Lounge Interior"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="bg-white border border-[#E4E4E0] rounded p-6">
                <h3 className="text-lg font-bold text-[#161618] mb-4">
                  Location & Access
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed mb-4">
                  Located on the 2nd floor of the Student Union Building (next to the main library). Access requires UHO student ID card. Open to all international degree-seeking and exchange students.
                </p>
                <div className="p-4 bg-[#F8F8F6] rounded">
                  <div className="text-xs font-bold text-[#161618] uppercase tracking-wider mb-2">
                    Operating Hours
                  </div>
                  <div className="space-y-2">
                    {hours.map((h) => (
                      <div key={h.day} className="flex justify-between text-sm">
                        <span className="text-[#545458]">{h.day}</span>
                        <span className="font-semibold text-[#161618]">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-[#0F2460] text-white rounded">
                <h3 className="text-xl font-bold mb-3">Quick Contact</h3>
                <div className="space-y-3 text-sm text-white/90">
                  <div>
                    <div className="text-white/70 text-xs mb-1">Email</div>
                    <div className="font-semibold">international@uho.ac.id</div>
                  </div>
                  <div>
                    <div className="text-white/70 text-xs mb-1">Phone</div>
                    <div className="font-semibold">+62 401 3193737 ext. 205</div>
                  </div>
                  <div>
                    <div className="text-white/70 text-xs mb-1">WhatsApp</div>
                    <div className="font-semibold">+62 812 4567 8901</div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white border border-[#E4E4E0] rounded">
                <h3 className="text-base font-bold text-[#161618] mb-3">
                  Staff Directory
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <div className="font-semibold text-[#161618]">Dr. Siti Rahma</div>
                    <div className="text-xs text-[#545458]">Director, International Office</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#161618]">Ahmad Rizal, M.Ed.</div>
                    <div className="text-xs text-[#545458]">Student Services Coordinator</div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#161618]">Maria Santos</div>
                    <div className="text-xs text-[#545458]">Mobility Program Officer</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Lounge Facilities
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Modern amenities designed for comfort, productivity, and social connection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((fac) => {
              const Icon = fac.icon
              return (
                <div key={fac.title} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                  <div className="w-12 h-12 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center mb-4">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-base font-bold text-[#161618] mb-2">
                    {fac.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Services Available
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Comprehensive support covering academic, administrative, and daily life needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div key={svc.title} className="p-6 bg-white border border-[#E4E4E0] rounded">
                <h3 className="text-base font-bold text-[#161618] mb-4 pb-3 border-b border-[#E4E4E0]">
                  {svc.title}
                </h3>
                <ul className="space-y-2">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[#545458]">
                      <span className="text-[#1D4ED8] font-bold mt-0.5">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
