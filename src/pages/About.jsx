import PageBanner from '../components/PageBanner'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const leaders = [
  {
    name: 'Prof. Dr. Ir. Muhammad Zamrun F., M.Si., M.Sc., Ph.D.',
    role: 'Rektor',
    desc: 'Memimpin arah kebijakan umum, transformasi kelembagaan menuju universitas berdaya saing global.',
  },
  {
    name: 'Prof. Dr. Ir. H. La Rianda, M.Si.',
    role: 'Wakil Rektor I (Bidang Akademik)',
    desc: 'Mengkoordinasikan mutu kurikulum, akreditasi internasional, dan inovasi pembelajaran digital.',
  },
  {
    name: 'Dr. Ir. Hj. Niken Widyastuti, M.Si.',
    role: 'Wakil Rektor II (Bidang Umum & Keuangan)',
    desc: 'Mengelola tata kelola aset, sarana prasarana modern, dan efisiensi keuangan perguruan tinggi.',
  },
  {
    name: 'Prof. Dr. H. Bahtiar, M.Si.',
    role: 'Wakil Rektor III (Bidang Kemahasiswaan & Alumni)',
    desc: 'Membina prestasi kompetisi nasional, kewirausahaan, serta jejaring alumni UHO di seluruh Indonesia.',
  },
]

const milestones = [
  { year: '1964', title: 'Pendirian Universitas', desc: 'UHO didirikan sebagai universitas swasta rintisan dengan komitmen membuka akses pendidikan tinggi di Sulawesi Tenggara.' },
  { year: '1981', title: 'Penegerian Menjadi PTN', desc: 'Secara resmi bertransformasi menjadi Perguruan Tinggi Negeri berdasarkan Keputusan Presiden RI.' },
  { year: '2000', title: 'Perluasan Pascasarjana', desc: 'Membuka program magister dan doktoral untuk memperkuat kapasitas riset akademisi lokal.' },
  { year: '2013', title: 'Penetapan Nama UHO', desc: 'Penyesuaian tata nama institusi menjadi Universitas Halu Oleo dengan penataan tata kelola BLU.' },
  { year: '2024', title: 'Pengakuan Akreditasi Unggul', desc: '12 program studi meraih predikat Unggul BAN-PT dan institusi menembus pemeringkatan THE World University Rankings.' },
]

export default function About() {
  return (
    <div>
      <PageBanner
        title="Tentang Universitas Halu Oleo"
        subtitle="Mengenal sejarah, visi kemaritiman, dan arah kepemimpinan institusi pendidikan tinggi negeri di Kendari, Sulawesi Tenggara."
        breadcrumbs={['Tentang UHO']}
      />

      {/* Profil Section */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-6">
                Pusat Pengembangan Ilmu Pengetahuan dan Kebudayaan Pesisir
              </h2>
              <p className="text-base sm:text-lg text-[#161618] leading-relaxed mb-4">
                Universitas Halu Oleo (UHO) berkedudukan di Kota Kendari, Sulawesi Tenggara, berdiri sejak tahun 1964 dan kini berkembang menjadi perguruan tinggi negeri terbesar di kawasan timur Indonesia.
              </p>
              <p className="text-sm sm:text-base text-[#545458] leading-relaxed mb-8">
                Dengan lebih dari 38.000 mahasiswa aktif serta 120 program studi yang dinaungi oleh 15 fakultas dan program pascasarjana, UHO fokus mengintegrasikan riset biosains maritim, pertambangan berkelanjutan, serta pengabdian masyarakat pulau-pulau terpencil.
              </p>

              {/* Data numbers: Scale without icon squares */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#E4E4E0]">
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">38.000+</div>
                  <div className="text-xs text-[#545458] mt-1 font-medium">Mahasiswa Aktif</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">120+</div>
                  <div className="text-xs text-[#545458] mt-1 font-medium">Program Studi</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">15</div>
                  <div className="text-xs text-[#545458] mt-1 font-medium">Fakultas & Sekolah</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#1D4ED8]">1964</div>
                  <div className="text-xs text-[#545458] mt-1 font-medium">Tahun Berdiri</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#F0F0ED] p-2 rounded">
                <img
                  src="https://datasultra.com/wp-content/uploads/2024/11/IMG-20241106-WA0002-1068x941.jpg"
                  alt="Kampus Hijau Bumi Mokodompit UHO"
                  className="w-full h-80 sm:h-96 object-cover rounded"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section id="visi-misi" className="section bg-[#FFFFFF] border-y border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Visi dan Misi Institusi
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Landasan strategis penyelenggaraan Tri Dharma Perguruan Tinggi berorientasi global dan berwawasan lingkungan pesisir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#0F2460] text-white p-8 rounded">
              <div className="text-xs font-semibold text-[#FACC15] mb-3">Visi UHO 2030</div>
              <h3 className="text-xl font-bold text-white mb-4">
                Pusat Unggulan Iptek Berwawasan Lingkungan Pesisir dan Perdesaan
              </h3>
              <p className="text-sm text-white/85 leading-relaxed">
                Menjadi universitas berdaya saing internasional dalam pengembangan ilmu pengetahuan, teknologi, dan seni yang berwawasan lingkungan, kelautan, dan pedesaan pada tahun 2030.
              </p>
            </div>

            <div className="bg-[#F8F8F6] border border-[#E4E4E0] p-8 rounded">
              <div className="text-xs font-semibold text-[#1D4ED8] mb-3">Misi Strategis</div>
              <ul className="space-y-4 text-sm text-[#161618]">
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1D4ED8] mt-0.5">&bull;</span>
                  <span>Menyelenggarakan pendidikan bermutu tinggi yang adaptif terhadap kebutuhan industri dan masyarakat kepulauan.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1D4ED8] mt-0.5">&bull;</span>
                  <span>Menghasilkan penelitian bernilai invensi dan paten yang memecahkan masalah kelautan, pertambangan, dan ketahanan pangan.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1D4ED8] mt-0.5">&bull;</span>
                  <span>Menerapkan inovasi teknologi terapan untuk pemberdayaan masyarakat pedesaan dan pesisir Sulawesi Tenggara.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="font-bold text-[#1D4ED8] mt-0.5">&bull;</span>
                  <span>Mewujudkan tata kelola perguruan tinggi yang akuntabel, transparan, dan berorientasi pada kemitraan global.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Sejarah: Editorial Timeline */}
      <section id="sejarah" className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Linimasa Sejarah Perkembangan
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Tonggak penting perjalanan panjang institusi sejak didirikan hingga pencapaian standar mutu terkini.
            </p>
          </div>

          <div className="border-t border-[#E4E4E0]">
            {milestones.map((m) => (
              <div key={m.year} className="py-6 border-b border-[#E4E4E0] grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                <div className="md:col-span-2 text-2xl font-bold text-[#1D4ED8]">{m.year}</div>
                <div className="md:col-span-4 font-bold text-[#161618] text-base">{m.title}</div>
                <div className="md:col-span-6 text-sm text-[#545458] leading-relaxed">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pimpinan */}
      <section id="struktur" className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Pimpinan Rektorat UHO
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Jajaran kepemimpinan universitas masa bakti aktif dalam menjalankan Tri Dharma Perguruan Tinggi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leaders.map((l) => (
              <div key={l.role} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                <div className="text-xs font-semibold text-[#1D4ED8] mb-1">{l.role}</div>
                <h3 className="text-base font-bold text-[#161618] mb-2">{l.name}</h3>
                <p className="text-sm text-[#545458] leading-relaxed">{l.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
