import PageBanner from '../components/PageBanner'
import { FileText, Download as DownloadIcon, FileCheck, BookOpen } from 'lucide-react'

const categories = [
  {
    title: 'Admission & Application',
    icon: FileCheck,
    files: [
      { name: 'International Student Application Form', size: '245 KB', format: 'PDF', url: '#' },
      { name: 'Required Documents Checklist', size: '180 KB', format: 'PDF', url: '#' },
      { name: 'Scholarship Application Guidelines', size: '320 KB', format: 'PDF', url: '#' },
      { name: 'English Proficiency Requirements', size: '150 KB', format: 'PDF', url: '#' },
    ],
  },
  {
    title: 'Academic Programs',
    icon: BookOpen,
    files: [
      { name: 'Faculty & Study Program Catalog 2027', size: '2.4 MB', format: 'PDF', url: '#' },
      { name: 'Course Descriptions (English-Taught)', size: '890 KB', format: 'PDF', url: '#' },
      { name: 'Academic Calendar 2026/2027', size: '420 KB', format: 'PDF', url: '#' },
      { name: 'Credit Transfer Policy', size: '210 KB', format: 'PDF', url: '#' },
    ],
  },
  {
    title: 'Immigration & Visa',
    icon: FileText,
    files: [
      { name: 'Student Visa (KITAS) Application Guide', size: '680 KB', format: 'PDF', url: '#' },
      { name: 'Immigration Procedures Handbook', size: '1.2 MB', format: 'PDF', url: '#' },
      { name: 'STM & SKTT Registration Form', size: '340 KB', format: 'PDF', url: '#' },
      { name: 'Re-entry Permit Application Form', size: '190 KB', format: 'PDF', url: '#' },
    ],
  },
  {
    title: 'Student Life & Housing',
    icon: FileText,
    files: [
      { name: 'Campus Life Orientation Handbook', size: '3.8 MB', format: 'PDF', url: '#' },
      { name: 'Dormitory Application Form', size: '280 KB', format: 'PDF', url: '#' },
      { name: 'Off-Campus Housing Directory', size: '540 KB', format: 'PDF', url: '#' },
      { name: 'Health Insurance Information', size: '310 KB', format: 'PDF', url: '#' },
    ],
  },
  {
    title: 'Partnership & Mobility',
    icon: FileText,
    files: [
      { name: 'Mobility Partner Universities List', size: '450 KB', format: 'PDF', url: '#' },
      { name: 'Exchange Student Handbook', size: '1.6 MB', format: 'PDF', url: '#' },
      { name: 'Learning Agreement Template', size: '220 KB', format: 'DOCX', url: '#' },
      { name: 'Transcript of Records Template', size: '180 KB', format: 'XLSX', url: '#' },
    ],
  },
  {
    title: 'Forms & Templates',
    icon: FileText,
    files: [
      { name: 'Leave of Absence Request Form', size: '150 KB', format: 'PDF', url: '#' },
      { name: 'Course Add/Drop Form', size: '130 KB', format: 'PDF', url: '#' },
      { name: 'Transcript Request Form', size: '120 KB', format: 'PDF', url: '#' },
      { name: 'Recommendation Letter Request', size: '140 KB', format: 'PDF', url: '#' },
    ],
  },
]

export default function Download() {
  return (
    <div>
      <PageBanner
        title="Download Center"
        subtitle="Access essential forms, academic catalogs, handbooks, and policy documents for international students."
        breadcrumbs={['Download']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Document Library
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              All forms and guides are updated for Academic Year 2026/2027. For questions, contact International Office.
            </p>
          </div>

          <div className="space-y-8">
            {categories.map((cat) => {
              const Icon = cat.icon
              return (
                <div key={cat.title} className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
                  <div className="p-6 bg-[#F8F8F6] border-b border-[#E4E4E0] flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center flex-shrink-0">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#161618]">
                      {cat.title}
                    </h3>
                  </div>

                  <div className="p-6">
                    <div className="space-y-3">
                      {cat.files.map((file) => (
                        <div key={file.name} className="p-4 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex items-center justify-between gap-4 hover:bg-white transition-colors">
                          <div className="flex items-center gap-4 flex-1 min-w-0">
                            <div className="w-10 h-10 bg-white border border-[#E4E4E0] rounded flex items-center justify-center flex-shrink-0">
                              <FileText size={20} className="text-[#545458]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-bold text-sm text-[#161618] mb-1 truncate">
                                {file.name}
                              </div>
                              <div className="text-xs text-[#545458]">
                                {file.format} &bull; {file.size}
                              </div>
                            </div>
                          </div>
                          <a
                            href={file.url}
                            className="btn-primary text-xs py-2 px-4 whitespace-nowrap"
                            download
                          >
                            <DownloadIcon size={13} /> Download
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-10 p-6 bg-white border border-[#E4E4E0] rounded">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#161618] mb-1">
                  Need a Document Not Listed?
                </h3>
                <p className="text-sm text-[#545458]">
                  Contact International Office for additional forms, official certificates, or translated documents.
                </p>
              </div>
              <a href="mailto:international@uho.ac.id" className="btn-secondary whitespace-nowrap">
                Request Document
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
