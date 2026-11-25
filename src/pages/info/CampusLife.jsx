import { Link } from 'react-router-dom'
import PageBanner from '../../components/PageBanner'
import { Home, Utensils, Wifi, Library, Heart, MapPin } from 'lucide-react'

const facilities = [
  {
    icon: Library,
    title: 'Central Library',
    desc: 'Modern study spaces with 75,000+ volumes, digital database access (ScienceDirect, IEEE), and quiet reading zones open until 9 PM.',
  },
  {
    icon: Utensils,
    title: 'Campus Cafeteria',
    desc: 'Multiple dining halls serving Indonesian and international cuisine with halal-certified options. Vegetarian meals available daily.',
  },
  {
    icon: Wifi,
    title: 'Free Wi-Fi Coverage',
    desc: 'High-speed internet throughout campus grounds, libraries, and student centers. Eduroam roaming available for partner institutions.',
  },
  {
    icon: Heart,
    title: 'Health Center',
    desc: '24/7 medical clinic with general practitioners, emergency care, and free health checkups for international students.',
  },
  {
    icon: Home,
    title: 'Sports Complex',
    desc: 'Gymnasium, swimming pool, soccer field, basketball courts, and indoor badminton halls with equipment rental services.',
  },
  {
    icon: MapPin,
    title: 'Student Union Building',
    desc: 'Hub for student organizations, event spaces, prayer rooms, ATM banking services, and international student lounge.',
  },
]

const activities = [
  {
    title: 'Cultural Integration Week',
    time: 'Every Semester Start',
    desc: 'Welcome activities featuring traditional Tolaki dance, local food tasting, and city tour to Kendari landmarks.',
  },
  {
    title: 'Indonesian Language Café',
    time: 'Weekly on Friday',
    desc: 'Casual conversation practice with Indonesian students over coffee. Improve your Bahasa skills in a relaxed setting.',
  },
  {
    title: 'Weekend Field Trips',
    time: 'Monthly Excursions',
    desc: 'Organized visits to Wakatobi Dive Resort, Moramo Waterfall, traditional villages, and marine conservation sites.',
  },
  {
    title: 'International Food Festival',
    time: 'Bi-Annual Event',
    desc: 'Students from different countries showcase traditional dishes. Share your culture through cuisine and recipes.',
  },
]

const studentLife = [
  { label: 'Student Organizations', value: '30+ Active Clubs', desc: 'Academic, cultural, sports, and volunteer groups' },
  { label: 'Campus Housing', value: '800+ Beds', desc: 'On-campus dormitories within walking distance' },
  { label: 'Green Campus Area', value: '250 Hectares', desc: 'Tropical botanical gardens and open spaces' },
  { label: 'International Students', value: '12 Countries', desc: 'Diverse community from Asia, Europe, Americas' },
]

export default function CampusLife() {
  return (
    <div>
      <PageBanner
        title="Campus Life at UHO"
        subtitle="Experience vibrant student community, modern facilities, and authentic Indonesian culture on Kendari's green campus."
        breadcrumbs={['Information', 'Campus Life']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Life on Campus
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Balance academic excellence with enriching social experiences in a safe, welcoming environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {studentLife.map((stat) => (
              <div key={stat.label} className="p-6 bg-white border border-[#E4E4E0] rounded">
                <div className="text-sm text-[#545458] mb-1">{stat.label}</div>
                <div className="text-2xl font-bold text-[#1D4ED8] mb-2">{stat.value}</div>
                <div className="text-sm text-[#545458]">{stat.desc}</div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80"
              alt="UHO Campus Life"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Campus Facilities
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Modern infrastructure supporting academic work, recreation, and daily needs.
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
                  {fac.title === 'Health Center' && (
                    <Link
                      to="/information/health-care"
                      className="inline-block text-sm font-semibold text-[#1D4ED8] hover:underline mt-3"
                    >
                      Open the Health Care guide
                    </Link>
                  )}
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
              Social Activities & Events
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Regular programs designed for cultural exchange and friendship building beyond the classroom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities.map((act) => (
              <div key={act.title} className="p-6 bg-white border border-[#E4E4E0] rounded">
                <div className="text-xs font-semibold text-[#1D4ED8] mb-2">
                  {act.time}
                </div>
                <h3 className="text-lg font-bold text-[#161618] mb-3">
                  {act.title}
                </h3>
                <p className="text-sm text-[#545458] leading-relaxed">
                  {act.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
