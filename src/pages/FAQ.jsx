import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { ChevronDown, Search, Mail } from 'lucide-react'

const faqCategories = [
  {
    category: 'Admission & Application',
    questions: [
      {
        q: 'What are the minimum requirements for international students?',
        a: 'High school diploma (for Bachelor) or Bachelor degree (for Master), English proficiency (TOEFL iBT 61+ or IELTS 5.5+), valid passport with 18+ months validity, and sufficient financial support. Some programs may have additional requirements.',
      },
      {
        q: 'When is the application deadline?',
        a: 'Fall semester intake: June 30 for September start. Spring semester intake: December 31 for February start. Early application recommended due to visa processing time (6-8 weeks).',
      },
      {
        q: 'Is scholarship available for international students?',
        a: 'Yes. UHO offers merit-based scholarships covering 25-50% tuition for qualified applicants. Indonesian government scholarships (KNB) and partner university exchange scholarships also available. Apply separately through respective portals.',
      },
      {
        q: 'Can I apply without English proficiency test score?',
        a: 'Conditional admission possible if you complete UHO English Proficiency Test on arrival or enroll in English preparatory course during first semester. Full admission granted upon passing.',
      },
    ],
  },
  {
    category: 'Academic Programs',
    questions: [
      {
        q: 'Which programs are taught in English?',
        a: 'Selected courses in Engineering, Marine Science, Economics, and Public Health offer English instruction. Most programs use Indonesian with English support materials. BIPA language course recommended for non-Indonesian speakers.',
      },
      {
        q: 'How long is a semester at UHO?',
        a: '16 weeks (4 months) per semester. Fall semester: September-January. Spring semester: February-June. Summer courses available June-August (optional).',
      },
      {
        q: 'Can I transfer credits from another university?',
        a: 'Yes, up to 50% of required credits transferable if courses are equivalent and grade is C or above. Submit official transcript and course syllabi to Academic Affairs for evaluation.',
      },
      {
        q: 'What is the grading system?',
        a: 'Letter grades A (4.0) to E (0.0). Minimum passing grade is C (2.0). Cumulative GPA of 2.75 required to maintain good academic standing. Dean\'s List recognition for GPA 3.50+.',
      },
    ],
  },
  {
    category: 'Visa & Immigration',
    questions: [
      {
        q: 'Do I need a visa to study in Indonesia?',
        a: 'Yes, student visa (KITAS) required for degree programs longer than 60 days. Apply at Indonesian Embassy in home country with Letter of Acceptance from UHO. Processing time: 2-4 weeks.',
      },
      {
        q: 'Can I extend my student visa?',
        a: 'Yes, KITAS renewable annually as long as you maintain full-time student status. Apply 30 days before expiration at Immigration Office Kendari with academic progress report and updated financial proof.',
      },
      {
        q: 'Can I travel outside Indonesia during my studies?',
        a: 'Yes, but you must obtain Re-entry Permit (multiple-entry) from Immigration Office 3-5 days before departure. Valid for duration of your KITAS. Single-entry permit also available.',
      },
      {
        q: 'What happens if I overstay my visa?',
        a: 'Overstay penalty is IDR 1 million per day. Serious overstays may result in deportation and ban from re-entering Indonesia. Always monitor expiration date and renew early.',
      },
    ],
  },
  {
    category: 'Housing & Living Costs',
    questions: [
      {
        q: 'Is on-campus housing available?',
        a: 'Yes, limited on-campus dormitories for international students (shared room IDR 800k/month, private IDR 1.2 million/month). Apply early via housing application form. Off-campus apartments: IDR 1.5-3 million/month.',
      },
      {
        q: 'What is the average monthly living cost in Kendari?',
        a: 'Estimate IDR 3-4 million (USD 200-270) per month covering accommodation, food, transportation, and personal expenses. Kendari is more affordable than Jakarta or Bali.',
      },
      {
        q: 'Is food halal-certified on campus?',
        a: 'Yes, all campus cafeterias serve halal food. Vegetarian options available daily. Supermarkets and restaurants in Kendari also offer halal-certified products.',
      },
      {
        q: 'Can I work part-time as international student?',
        a: 'On-campus work permitted up to 20 hours/week with university approval (teaching assistant, library staff, research assistant). Off-campus employment not allowed under student visa regulations.',
      },
    ],
  },
  {
    category: 'Health & Safety',
    questions: [
      {
        q: 'Do I need health insurance?',
        a: 'Yes, mandatory health insurance required for all international students. UHO offers group insurance plan (IDR 1.2 million/year) or you may use international insurance with Indonesia coverage.',
      },
      {
        q: 'Is there a health clinic on campus?',
        a: 'Yes, 24/7 campus health center provides general medical care, emergency treatment, and free basic medications. Serious cases referred to Kendari Regional Hospital (5 km from campus).',
      },
      {
        q: 'Is Kendari safe for international students?',
        a: 'Kendari is generally safe with low crime rate. Campus security operates 24/7 with CCTV monitoring. Follow standard safety precautions. Emergency hotline: 112 (police), 118 (ambulance).',
      },
      {
        q: 'What vaccinations are required?',
        a: 'Yellow fever vaccination certificate required if arriving from endemic countries. Recommended: Hepatitis A/B, Typhoid, Tetanus, and MMR. COVID-19 vaccination may be required depending on regulations.',
      },
    ],
  },
  {
    category: 'General & Practical',
    questions: [
      {
        q: 'What language is spoken at UHO?',
        a: 'Indonesian (Bahasa Indonesia) is primary language. Many staff and students speak basic English. BIPA language course strongly recommended for non-Indonesian speakers to ease daily communication.',
      },
      {
        q: 'How do I get to Kendari?',
        a: 'Fly to Haluoleo Airport (KDI) via connecting flights from Jakarta or Makassar. International Office offers free airport pickup service upon request (submit flight details 48 hours before arrival).',
      },
      {
        q: 'What is the climate in Kendari?',
        a: 'Tropical climate, warm year-round (25-32°C). Rainy season: November-April. Dry season: May-October. Light casual clothing suitable. Bring sunscreen and umbrella.',
      },
      {
        q: 'Can I open a bank account in Indonesia?',
        a: 'Yes, open account at BRI or Mandiri campus branch with passport and student ID. Minimum deposit IDR 50,000. ATMs located throughout campus. Mobile banking apps available.',
      },
    ],
  },
]

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-[#E4E4E0] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-[#F8F8F6] transition-colors"
      >
        <span className="font-bold text-sm sm:text-base text-[#161618] flex-1">
          {question}
        </span>
        <ChevronDown
          size={18}
          className={`text-[#1D4ED8] flex-shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm sm:text-base text-[#545458] leading-relaxed">
          {answer}
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCategories = faqCategories.map((cat) => ({
    ...cat,
    questions: cat.questions.filter(
      (item) =>
        item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.a.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((cat) => cat.questions.length > 0)

  return (
    <div>
      <PageBanner
        title="Frequently Asked Questions"
        subtitle="Quick answers to common questions about admission, academic programs, visa procedures, and student life at UHO."
        breadcrumbs={['FAQ']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl max-w-4xl">
          {/* Search */}
          <div className="mb-12">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#808085]" />
              <input
                type="text"
                placeholder="Search questions... (e.g., visa, scholarship, housing)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-base bg-white border border-[#E4E4E0] rounded text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          {/* FAQ Categories */}
          {filteredCategories.length === 0 ? (
            <div className="text-center py-16 bg-white border border-[#E4E4E0] rounded">
              <p className="text-[#545458] mb-4">No questions match your search.</p>
              <button
                onClick={() => setSearchQuery('')}
                className="btn-secondary text-xs"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filteredCategories.map((cat) => (
                <div key={cat.category} className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
                  <div className="p-5 bg-[#F8F8F6] border-b border-[#E4E4E0]">
                    <h2 className="text-lg sm:text-xl font-bold text-[#161618]">
                      {cat.category}
                    </h2>
                  </div>
                  <div>
                    {cat.questions.map((item, i) => (
                      <FAQItem key={i} question={item.q} answer={item.a} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Contact CTA */}
          <div className="mt-12 p-8 bg-[#0F2460] text-white rounded text-center">
            <Mail size={36} className="text-[#FACC15] mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">Still Have Questions?</h3>
            <p className="text-white/80 text-sm mb-6 max-w-lg mx-auto">
              Can't find the answer you're looking for? Contact our International Office team for personalized assistance.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href="mailto:international@uho.ac.id" className="btn-gold">
                Email Us: international@uho.ac.id
              </a>
              <a href="https://wa.me/6281245678901" target="_blank" rel="noreferrer" className="btn-ghost-white">
                WhatsApp: +62 812 4567 8901
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
