import PageBanner from '../components/PageBanner'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const jalurs = [
  {
    name: 'SNBP',
    full: 'Seleksi Nasional Berdasarkan Prestasi',
    desc: 'Jalur seleksi nasional berbasis rekam jejak prestasi akademik nilai rapor semester 1–5 serta portofolio bakat tanpa ujian tulis.',
    syarat: [
      'Siswa SMA/SMK/MA kelas XII dengan NISN terdaftar di PDSS',
      'Termasuk kuota siswa eligible pemeringkatan sekolah',
      'Memiliki portofolio untuk program studi olahraga atau seni',
    ],
    deadline: 'Januari – Februari 2025',
    link: 'https://snpmb.bppp.kemdikbud.go.id',
  },
  {
    name: 'SNBT',
    full: 'Seleksi Nasional Berdasarkan Tes (UTBK)',
    desc: 'Jalur seleksi nasional berbasis Ujian Tulis Berbasis Komputer (UTBK) yang mengukur potensi kognitif dan literasi penalaran matematika.',
    syarat: [
      'Lulusan SMA/SMK/MA tahun 2023, 2024, atau 2025',
      'Memiliki akun SNPMB terverifikasi dan membayar biaya UTBK',
      'Memilih maksimal 4 program studi (akademik dan vokasi)',
    ],
    deadline: 'Maret – April 2025',
    link: 'https://snpmb.bppp.kemdikbud.go.id',
  },
  {
    name: 'SM-UHO',
    full: 'Seleksi Mandiri Universitas Halu Oleo',
    desc: 'Jalur seleksi lokal yang diselenggarakan langsung oleh UHO untuk memberi kesempatan bagi putra-putri daerah dan talenta khusus.',
    syarat: [
      'Lulusan SMA/SMK/MA sederajat tanpa batasan usia tertentu',
      'Mengikuti ujian Computer Based Testing (CBT) mandiri UHO',
      'Melengkapi berkas verifikasi dan kesanggupan akademik',
    ],
    deadline: 'Juni – Juli 2025',
    link: 'https://mandiri.uho.ac.id',
  },
]

const procedures = [
  {
    title: 'Registrasi Akun Resmi SNPMB atau Portal Mandiri',
    desc: 'Calon pendaftar membuat dan memverifikasi data kependudukan dan sekolah asal menggunakan NISN dan NPSN aktif.',
  },
  {
    title: 'Pengisian Biodata dan Pemilihan Program Studi',
    desc: 'Mengisi form data diri, mengunggah pasfoto resmi, dan menentukan prodi pilihan pertama serta pilihan cadangan di UHO.',
  },
  {
    title: 'Pelaksanaan Ujian atau Verifikasi Dokumen Rapor',
    desc: 'Mengikuti tes berbasis komputer pada lokasi yang ditentukan atau menunggu proses validasi nilai rapor oleh tim seleksi.',
  },
  {
    title: 'Pengumuman Kelulusan dan Registrasi Ulang Mahasiswa',
    desc: 'Melihat hasil seleksi melalui portal resmi dan melakukan daftar ulang serta verifikasi berkas penentuan tarif Uang Kuliah Tunggal (UKT).',
  },
]

export default function Admission() {
  return (
    <div>
      <PageBanner
        title="Penerimaan Mahasiswa Baru"
        subtitle="Informasi jalur seleksi nasional SNBP, SNBT, serta Seleksi Mandiri UHO tahun akademik 2025/2026."
        breadcrumbs={['Penerimaan']}
      />

      {/* Jalur Penerimaan */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Jalur Pendaftaran Resmi UHO
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Pilih jalur yang sesuai dengan kualifikasi pendidikan dan jadwal yang telah ditetapkan pemerintah.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jalurs.map((j) => (
              <div key={j.name} className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="inline-block bg-[#0F2460] text-white text-xs font-bold px-3 py-1 rounded mb-4">
                    {j.name}
                  </div>
                  <h3 className="text-lg font-bold text-[#161618] mb-2 leading-snug">
                    {j.full}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed mb-6">
                    {j.desc}
                  </p>

                  <div className="mb-6 pt-4 border-t border-[#E4E4E0]">
                    <div className="text-xs font-bold text-[#161618] uppercase tracking-wider mb-3">
                      Ketentuan & Persyaratan
                    </div>
                    <ul className="space-y-2 text-xs text-[#545458]">
                      {j.syarat.map((s) => (
                        <li key={s} className="flex items-start gap-2">
                          <CheckCircle2 size={13} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E4E4E0]">
                  <div className="text-xs text-[#545458] mb-1 font-medium">Periode Pendaftaran</div>
                  <div className="text-sm font-bold text-[#161618] mb-4">{j.deadline}</div>
                  <a
                    href={j.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary w-full text-xs"
                  >
                    Kunjungi Portal Pendaftaran <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prosedur Pendaftaran: Natural semantic sequence without 01/02/03 index tags */}
      <section className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Tahapan Prosedur Pendaftaran
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Langkah berurutan dari registrasi akun hingga penyelesaian administrasi daftar ulang.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {procedures.map((proc, index) => (
              <div key={proc.title} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#1D4ED8] mb-3">
                    Tahap {index + 1}
                  </div>
                  <h3 className="text-base font-bold text-[#161618] mb-3 leading-snug">
                    {proc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#545458] leading-relaxed">
                    {proc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solid CTA: No gradients, no glass */}
      <section className="bg-[#0F2460] text-white py-16">
        <div className="container-xl text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Butuh Bantuan Seputar Pendaftaran?
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8">
            Hubungi Pusat Layanan Terpadu Humas UHO atau kunjungi langsung Gedung Rektorat Kampus Hijau Bumi Mokodompit Kendari.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="/contact" className="btn-gold">
              Hubungi Helpdesk PMB <ArrowRight size={15} />
            </Link>
            <Link to="/academics" className="btn-ghost-white">
              Cek Program Studi
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
