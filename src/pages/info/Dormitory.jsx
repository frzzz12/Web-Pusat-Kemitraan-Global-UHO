import PageBanner from '../../components/PageBanner'
import { Home, Users, Wifi, Utensils, ShieldCheck, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'

const dormTypes = [
  {
    name: 'International Student House',
    category: 'Shared Room (2-3 students)',
    price: 'IDR 800.000/month',
    usd: '~ USD 53',
    features: [
      'Air conditioning',
      'Shared bathroom (2 rooms)',
      'Study desk and chair',
      'Wardrobe and storage',
      'Free Wi-Fi',
      'Utilities included',
    ],
    availability: 'Limited to 60 beds',
  },
  {
    name: 'Graduate Student Dormitory',
    category: 'Private Single Room',
    price: 'IDR 1.200.000/month',
    usd: '~ USD 80',
    features: [
      'Air conditioning',
      'Private bathroom',
      'Study desk and chair',
      'Wardrobe and storage',
      'Free Wi-Fi',
      'Kitchenette access',
    ],
    availability: 'Available for Master/PhD students',
  },
]

const facilities = [
  { icon: Wifi, title: 'Free Internet', desc: '24/7 high-speed Wi-Fi coverage in all rooms and common areas' },
  { icon: Utensils, title: 'Shared Kitchen', desc: 'Communal cooking facilities with stove, refrigerator, and utensils' },
  { icon: ShieldCheck, title: '24/7 Security', desc: 'CCTV monitoring, security guards, and electronic access control' },
  { icon: Clock, title: 'Laundry Facilities', desc: 'Coin-operated washing machines and drying areas available' },
  { icon: Users, title: 'Common Lounge', desc: 'Study rooms, TV lounge, and recreational spaces for socializing' },
  { icon: Home, title: 'Housekeeping', desc: 'Weekly cleaning service for common areas and monthly room inspection' },
]

const rules = [
  'Quiet hours: 10 PM - 6 AM (no loud music or gatherings)',
  'Guest visitors allowed until 9 PM (registration required at front desk)',
  'No smoking inside rooms (designated outdoor smoking areas only)',
  'No cooking in bedrooms (use shared kitchen facilities)',
  'Damage deposit: IDR 500,000 (refundable upon checkout)',
  'Minimum contract: 1 semester (6 months)',
]

const applicationSteps = [
  {
    step: '1',
    title: 'Online Application',
    desc: 'Submit dormitory application form via International Office portal after receiving admission letter.',
  },
  {
    step: '2',
    title: 'Payment & Contract',
    desc: 'Pay first month rent and deposit. Sign rental agreement with Housing Office.',
  },
  {
    step: '3',
    title: 'Room Assignment',
    desc: 'Receive room key and orientation schedule. Move-in permitted 1 week before semester starts.',
  },
  {
    step: '4',
    title: 'Check-in Inspection',
    desc: 'Complete room condition form with staff. Report any existing damage within 48 hours.',
  },
]

export default function Dormitory() {
  return (
    <div>
      <PageBanner
        title="Student Dormitory & Housing"
        subtitle="Safe, affordable on-campus accommodation within walking distance to classes, library, and student facilities."
        breadcrumbs={['Information', 'Dormitory']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              On-Campus Housing Options
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Choose from shared or private rooms in modern dormitory buildings reserved for international students.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dormTypes.map((dorm) => (
              <div key={dorm.name} className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
                <div className="p-6 bg-[#0F2460] text-white">
                  <div className="text-xs font-semibold text-[#FACC15] mb-2">
                    {dorm.category}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{dorm.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-[#FACC15]">{dorm.price}</span>
                    <span className="text-white/70 text-sm">{dorm.usd}</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-xs font-bold text-[#161618] uppercase tracking-wider mb-4">
                    Room Features
                  </div>
                  <ul className="space-y-2 mb-6">
                    {dorm.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-[#545458]">
                        <span className="text-[#1D4ED8] font-bold mt-0.5">&bull;</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 border-t border-[#E4E4E0]">
                    <div className="text-xs text-[#545458] mb-1">Availability</div>
                    <div className="text-sm font-bold text-[#161618]">{dorm.availability}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-white border border-[#E4E4E0] rounded">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#161618] mb-1">
                  Off-Campus Housing Assistance
                </h3>
                <p className="text-sm text-[#545458]">
                  International Office maintains list of verified landlords offering apartments near campus (IDR 1.5-3 million/month).
                </p>
              </div>
              <Link to="/contact" className="btn-secondary whitespace-nowrap">
                Request List
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Dormitory Facilities & Services
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Modern amenities ensuring comfortable living and study environment.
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">
                Application Process
              </h2>
              <div className="space-y-4">
                {applicationSteps.map((item) => (
                  <div key={item.step} className="p-6 bg-white border border-[#E4E4E0] rounded flex gap-4">
                    <div className="w-10 h-10 bg-[#0F2460] text-[#FACC15] rounded flex items-center justify-center text-lg font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-[#161618] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#545458] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">
                Dormitory Rules
              </h2>
              <div className="p-6 bg-white border border-[#E4E4E0] rounded">
                <ul className="space-y-3">
                  {rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#545458]">
                      <span className="text-[#1D4ED8] font-bold mt-0.5">{i + 1}.</span>
                      <span className="flex-1">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 p-5 bg-[#EFF6FF] border border-[#BFDBFE] rounded">
                <h3 className="text-sm font-bold text-[#161618] mb-2">
                  Important Notice
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed">
                  Dormitory capacity is limited. Apply early upon receiving admission letter. Priority given to first-year and exchange students.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
