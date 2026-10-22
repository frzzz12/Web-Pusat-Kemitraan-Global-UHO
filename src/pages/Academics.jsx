import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { ArrowRight, ExternalLink } from 'lucide-react'

const faculties = [
  {
    name: 'Fakultas Teknik',
    desc: 'Pengembangan teknologi rekayasa infrastruktur, komputasi, dan pertambangan ramah lingkungan.',
    prodi: ['Teknik Sipil (Unggul)', 'Teknik Mesin (A)', 'Teknik Elektro (A)', 'Teknik Informatika (Unggul)', 'Teknik Pertambangan (A)', 'Teknik Arsitektur (A)', 'Teknik Kimia (B)', 'Teknik Lingkungan (B)'],
  },
  {
    name: 'Fakultas Kedokteran',
    desc: 'Pendidikan tenaga medis profesional berorientasi pada kesehatan pesisir dan penyakit tropis.',
    prodi: ['Pendidikan Dokter (Unggul)', 'Profesi Dokter (Unggul)', 'Ilmu Keperawatan (A)', 'Ilmu Kesehatan Masyarakat (A)', 'Farmasi (B)'],
  },
  {
    name: 'Fakultas Hukum',
    desc: 'Kajian hukum tata negara, hukum maritim, dan hukum agraria adat nusantara.',
    prodi: ['Ilmu Hukum (Unggul)', 'Magister Ilmu Hukum (A)', 'Doktor Ilmu Hukum (Unggul)'],
  },
  {
    name: 'Fakultas Ekonomi dan Bisnis',
    desc: 'Pusat riset ekonomi terapan, tata kelola akuntansi publik, dan manajemen bisnis digital.',
    prodi: ['Manajemen (Unggul)', 'Akuntansi (Unggul)', 'Ekonomi Pembangunan (A)', 'Magister Manajemen (Unggul)'],
  },
  {
    name: 'Fakultas Matematika dan Ilmu Pengetahuan Alam',
    desc: 'Riset dasar sains, analisis bioteknologi hayati, dan pemodelan geofisika daratan Sultra.',
    prodi: ['Matematika (A)', 'Fisika (A)', 'Kimia (A)', 'Biologi (A)', 'Statistika (A)', 'Ilmu Komputer (B)'],
  },
  {
    name: 'Fakultas Perikanan dan Ilmu Kelautan',
    desc: 'Riset kelautan unggulan Indonesia Timur meliputi oseanografi dan budidaya biota perairan.',
    prodi: ['Budidaya Perairan (A)', 'Ilmu Kelautan (A)', 'Manajemen Sumberdaya Perairan (A)', 'Teknologi Hasil Perikanan (A)'],
  },
  {
    name: 'Fakultas Pertanian',
    desc: 'Inovasi agribisnis dan teknologi ketahanan pangan daerah tropis berwawasan konservasi tanah.',
    prodi: ['Agroteknologi (Unggul)', 'Agribisnis (Unggul)', 'Ilmu Tanah (A)', 'Proteksi Tanaman (A)', 'Peternakan (A)'],
  },
  {
    name: 'Fakultas Keguruan dan Ilmu Pendidikan',
    desc: 'Pencetak tenaga pendidik profesional dan pengembang kurikulum pendidikan sains dan bahasa.',
    prodi: ['Pendidikan Matematika (Unggul)', 'Pendidikan Bahasa Inggris (Unggul)', 'Pendidikan Biologi (A)', 'PGSD (Unggul)'],
  },
]

const services = [
  {
    title: 'Perpustakaan Pusat UHO',
    category: 'Layanan Koleksi & Riset',
    desc: 'Koleksi lebih dari 75.000 judul buku fisik, repositori karya ilmiah sarjana dan magister, serta langganan basis data jurnal internasional ScienceDirect, SpringerLink, dan IEEE Xplore.',
    link: '#perpustakaan',
  },
  {
    title: 'SIAKAD (Sistem Informasi Akademik)',
    category: 'Sistem Terpadu',
    desc: 'Portal digital mahasiswa untuk pengisian Kartu Rencana Studi (KRS), monitoring nilai semester, transkrip nilai elektronik, dan pembayaran UKT secara terintegrasi.',
    link: 'https://siakad.uho.ac.id',
  },
  {
    title: 'SITEDI (Platform E-Learning)',
    category: 'Pembelajaran Daring',
    desc: 'Media interaksi perkuliahan daring berbasis LMS dengan kapasitas ruang kelas interaktif, forum diskusi akademis, dan pengumpulan tugas terverifikasi anti-plagiasi.',
    link: '#',
  },
  {
    title: 'Laboratorium Sentral Riset Terpadu',
    category: 'Fasilitas Praktikum',
    desc: 'Lebih dari 80 unit laboratorium terakreditasi untuk riset instrumen FTIR, XRD, AAS, serta inkubator bioteknologi mikroorganisme laut dan sampel pertambangan.',
    link: '#',
  },
]

export default function Academics() {
  const [active, setActive] = useState(0)

  return (
    <div>
      <PageBanner
        title="Fakultas & Program Studi"
        subtitle="Daftar lengkap 15 fakultas, jenjang pendidikan diploma hingga doktor, serta sarana riset ilmiah di lingkungan UHO."
        breadcrumbs={['Akademik']}
      />

      {/* Explorer Section */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Jelajahi Pilihan Fakultas
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Pilih fakultas di sisi kiri untuk melihat profil keilmuan dan daftar program studi aktif.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Faculty List */}
            <div className="lg:col-span-5 bg-white border border-[#E4E4E0] rounded divide-y divide-[#E4E4E0]">
              {faculties.map((fac, i) => (
                <button
                  key={fac.name}
                  onClick={() => setActive(i)}
                  className={`w-full text-left p-4 text-sm font-semibold transition-colors flex items-center justify-between ${
                    active === i
                      ? 'bg-[#0F2460] text-white'
                      : 'text-[#161618] hover:bg-[#F8F8F6]'
                  }`}
                >
                  <span>{fac.name}</span>
                  {active === i && <ArrowRight size={14} className="text-[#FACC15]" />}
                </button>
              ))}
            </div>

            {/* Selected Faculty Detail */}
            <div className="lg:col-span-7 bg-white border border-[#E4E4E0] rounded p-6 sm:p-8">
              <div className="text-xs font-semibold text-[#1D4ED8] mb-1">
                Fakultas Terpilih ({faculties[active].prodi.length} Program Studi)
              </div>
              <h3 className="text-2xl font-bold text-[#161618] mb-3">
                {faculties[active].name}
              </h3>
              <p className="text-sm text-[#545458] leading-relaxed mb-6">
                {faculties[active].desc}
              </p>

              <h4 className="text-xs font-bold text-[#161618] uppercase tracking-wider mb-4 pb-2 border-b border-[#E4E4E0]">
                Program Studi & Status Akreditasi
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {faculties[active].prodi.map((p) => (
                  <div
                    key={p}
                    className="p-3 bg-[#F8F8F6] border border-[#E4E4E0] rounded text-sm font-medium text-[#161618]"
                  >
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Akademik: Editorial Service Roster */}
      <section id="layanan" className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Infrastruktur dan Layanan Akademik
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Sistem informasi terintegrasi dan fasilitas pendukung kegiatan belajar mengajar di seluruh kampus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((svc) => (
              <div key={svc.title} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-1">
                    {svc.category}
                  </div>
                  <h3 className="text-lg font-bold text-[#161618] mb-3">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>
                <div>
                  <a
                    href={svc.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
                  >
                    Buka Layanan Portal <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
