import PageBanner from '../components/PageBanner'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const orgs = [
  {
    category: 'Lembaga Eksekutif & Legislatif',
    items: [
      { name: 'BEM Universitas Halu Oleo', desc: 'Badan Eksekutif Mahasiswa tingkat universitas pelaksana program kerja dan advokasi kemahasiswaan.' },
      { name: 'Majelis Permusyawaratan Mahasiswa (MPM)', desc: 'Lembaga perwakilan tinggi mahasiswa pemegang fungsi legislasi dan pengawasan internal kampus.' },
      { name: 'Badan Eksekutif Mahasiswa Fakultas (BEM-F)', desc: 'Koordinator kegiatan penalaran, advokasi, dan minat bakat di masing-masing 15 fakultas.' },
    ]
  },
  {
    category: 'Unit Kegiatan Mahasiswa (Minat & Bakat)',
    items: [
      { name: 'UKM Olahraga Kampus', desc: 'Pembinaan atlet mahasiswa cabang bulu tangkis, bola voli, pencak silat, karate, dan futsal berprestasi POMNAS.' },
      { name: 'UKM Seni & Teater Sintesa', desc: 'Pengembangan seni tari tradisional Sulawesi Tenggara, paduan suara mahasiswa, dan teater sastra.' },
      { name: 'UKM Mahasiswa Pencinta Alam (Mapala)', desc: 'Pendidikan lingkungan hidup, konservasi hutan mangrove, panjat tebing, dan penjelajahan alam bebas.' },
      { name: 'UKM Korps Sukarela PMI & Pramuka', desc: 'Layanan medis pertolongan pertama, aksi donor darah berkala, dan kepanduan kedisiplinan kampus.' },
      { name: 'UKM Lembaga Pers Mahasiswa (LPM)', desc: 'Pelatihan jurnalistik investigatif, literasi media digital, dan penerbitan majalah berkala kampus.' },
    ]
  }
]

const scholarships = [
  {
    name: 'KIP Kuliah Kemendikbudristek',
    type: 'Bantuan Pembebasan UKT & Biaya Hidup Bulanan',
    quota: '1.200 Mahasiswa per Angkatan',
    desc: 'Diperuntukkan bagi mahasiswa berprestasi akademik dari keluarga dengan keterbatasan ekonomi yang terdaftar di DTKS Kemensos.',
  },
  {
    name: 'Beasiswa Bank Indonesia',
    type: 'Biaya Pendidikan & Pelatihan Kepemimpinan Generasi Baru Indonesia (GenBI)',
    quota: '75 Mahasiswa per Tahun',
    desc: 'Diberikan kepada mahasiswa aktif jenjang sarjana dengan IPK minimal 3.00 yang lolos seleksi berkas dan wawancara Bank Indonesia.',
  },
  {
    name: 'Beasiswa Pemerintah Provinsi Sulawesi Tenggara',
    type: 'Bantuan Biaya Tugas Akhir & Pembebasan UKT Daerah',
    quota: 'Sesuai Kuota Pemda Kabupaten/Kota',
    desc: 'Program beasiswa Cerdas Sultra yang dikhususkan bagi mahasiswa asal kabupaten/kota di Sultra yang sedang menyusun skripsi.',
  },
  {
    name: 'Beasiswa Prestasi Akademik UHO',
    type: 'Potongan Uang Kuliah Tunggal (UKT) 50% - 100%',
    quota: '250 Mahasiswa per Semester',
    desc: 'Penghargaan universitas bagi mahasiswa peraih medali kompetisi resmi nasional Puspresnas (PIMNAS, ONMIPA, KRI, MTQ).',
  },
]

export default function StudentLife() {
  return (
    <div>
      <PageBanner
        title="Kehidupan Kampus & Kemahasiswaan"
        subtitle="Organisasi mahasiswa, peluang beasiswa pendidikan, dan fasilitas hunian asrama di lingkungan UHO."
        breadcrumbs={['Kemahasiswaan']}
      />

      {/* Foto Kampus Realistis: 1 Dominant picture */}
      <section className="section-sm bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=80"
                alt="Aktivitas Mahasiswa di Lingkungan Kampus UHO"
                className="w-full h-72 sm:h-96 object-cover rounded"
              />
            </div>
            <div className="md:col-span-4 bg-white border border-[#E4E4E0] p-6 sm:p-8 rounded">
              <h2 className="text-xl font-bold text-[#161618] mb-3">
                Ruang Dinamis Ekspresi Bakat dan Kepemimpinan
              </h2>
              <p className="text-sm text-[#545458] leading-relaxed mb-6">
                Kampus Bumi Mokodompit menyediakan ruang terbuka hijau, gelanggang olahraga, dan pusat kegiatan mahasiswa untuk menyeimbangkan capaian akademik dan kepekaan sosial.
              </p>
              <div className="text-xs font-semibold text-[#1D4ED8]">
                30+ Unit Kegiatan & Himpunan Mahasiswa Aktif
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Organisasi Mahasiswa: Clean Editorial Directory */}
      <section id="organisasi" className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Organisasi dan Wadah Kepemimpinan
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Daftar wadah aspirasi mahasiswa, riset minat bakat, dan kegiatan kerelawanan di tingkat kampus.
            </p>
          </div>

          <div className="space-y-10">
            {orgs.map((group) => (
              <div key={group.category}>
                <h3 className="text-base font-bold text-[#161618] mb-4 pb-2 border-b border-[#E4E4E0]">
                  {group.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.items.map((item) => (
                    <div key={item.name} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex flex-col justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-[#161618] mb-2 leading-snug">
                          {item.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#545458] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beasiswa */}
      <section id="beasiswa" className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Program Dukungan dan Beasiswa Kuliah
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Berbagai skema bantuan finansial dari pemerintah, mitra perbankan, dan universitas untuk menjamin kelancaran studi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {scholarships.map((s) => (
              <div key={s.name} className="p-6 sm:p-8 bg-white border border-[#E4E4E0] rounded flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-2">{s.quota}</div>
                  <h3 className="text-lg font-bold text-[#161618] mb-2 leading-snug">
                    {s.name}
                  </h3>
                  <div className="text-xs font-bold text-[#161618] mb-4 bg-[#F0F0ED] p-2.5 rounded">
                    {s.type}
                  </div>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Asrama: Solid dark container without gradient */}
      <section id="asrama" className="bg-[#0F2460] text-white py-16">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Hunian Asrama Mahasiswa Kampus UHO
              </h2>
              <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-6">
                Universitas menyediakan unit asrama terpadu di dalam lingkungan kampus bagi mahasiswa baru dan mahasiswa asal luar Kota Kendari, lengkap dengan akses jaringan internet, ruang ibadah, serta penjagaan keamanan 24 jam.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-white/10 rounded">
                  <div className="text-xl font-bold text-[#FACC15]">800+ Kamar</div>
                  <div className="text-xs text-white/70 mt-1">Kapasitas Hunian</div>
                </div>
                <div className="p-4 bg-white/10 rounded">
                  <div className="text-xl font-bold text-[#FACC15]">Terjangkau</div>
                  <div className="text-xs text-white/70 mt-1">Subsidi Universitas</div>
                </div>
                <div className="p-4 bg-white/10 rounded">
                  <div className="text-xl font-bold text-[#FACC15]">Di Kampus</div>
                  <div className="text-xs text-white/70 mt-1">Akses Jalan Kaki</div>
                </div>
              </div>
              <Link to="/contact" className="btn-gold">
                Informasi Registrasi Asrama <ArrowRight size={15} />
              </Link>
            </div>
            <div className="lg:col-span-5">
              <img
                src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80"
                alt="Gedung Asrama Mahasiswa UHO Kendari"
                className="w-full h-72 sm:h-80 object-cover rounded"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
