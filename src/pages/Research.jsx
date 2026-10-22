import PageBanner from '../components/PageBanner'
import { ExternalLink, ArrowRight } from 'lucide-react'

const researchCenters = [
  {
    name: 'Pusat Unggulan Iptek Kelautan dan Perikanan Tropis',
    focus: 'Oseanografi, budidaya lobster, dan bioteknologi rumput laut bernilai ekspor.',
    lead: 'LPPM UHO - Klaster Maritim',
  },
  {
    name: 'Pusat Studi Reklamasi Tambang & Konservasi Mineral',
    focus: 'Teknologi remediasi tanah pasca tambang nikel dan pemantauan kualitas air DAS.',
    lead: 'Fakultas Teknik & Kehutanan',
  },
  {
    name: 'Pusat Riset Kesehatan Kepulauan & Penyakit Tropis',
    focus: 'Studi epidemiologi malaria, stunting anak pesisir, dan fitofarmaka herbal lokal.',
    lead: 'Fakultas Kedokteran & Farmasi',
  },
  {
    name: 'Pusat Konservasi Biodiversitas Wallacea',
    focus: 'Inventarisasi flora fauna endemik Sulawesi Tenggara dan mitigasi perubahan iklim.',
    lead: 'Fakultas MIPA',
  },
  {
    name: 'Pusat Rekayasa Sistem Cerdas & Kecerdasan Buatan',
    focus: 'Sensor IoT monitoring lahan basah, sistem informasi logistik pulau, dan keamanan data.',
    lead: 'Laboratorium Rekayasa Informatika',
  },
  {
    name: 'Pusat Studi Budaya, Bahasa, dan Naskah Kuno Sultra',
    focus: 'Pelestarian bahasa daerah Tolaki, Muna, Buton, serta digitalisasi manuskrip keraton.',
    lead: 'Klaster Humaniora LPPM',
  },
]

const journals = [
  {
    name: 'Jurnal Ilmu dan Teknologi Kelautan Tropis',
    issn: '2087-9423',
    indexed: 'Scopus Q3 / SINTA 1',
    desc: 'Memuat artikel hasil riset oseanografi fisika, biologi kelautan, dan tata kelola pesisir terpadu.',
  },
  {
    name: 'Jurnal Penelitian Pendidikan Insani',
    issn: '1411-5255',
    indexed: 'Terakreditasi SINTA 3',
    desc: 'Kajian inovasi model pembelajaran sains, evaluasi pedagogis, dan literasi numerasi sekolah.',
  },
  {
    name: 'Jurnal Agribisnis dan Peternakan UHO',
    issn: '2301-8267',
    indexed: 'Terakreditasi SINTA 4',
    desc: 'Riset rantai pasok komoditas pertanian tropis, kelayakan ekonomi ternak, dan pemberdayaan petani.',
  },
  {
    name: 'Jurnal Rekayasa Sipil dan Pertambangan',
    issn: '2502-2318',
    indexed: 'Terakreditasi SINTA 4',
    desc: 'Studi geoteknik tanah lunak, stabilitas lereng bukit tambang, dan analisis struktur beton tahan gempa.',
  },
]

const communityServices = [
  {
    img: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80',
    title: 'Pemberdayaan Nelayan Pesisir Selat Tiworo',
    desc: 'Pendampingan teknologi budidaya kepiting bakau dan pengemasan produk turunan bernilai ekonomi tinggi untuk 12 kelompok usaha bersama.',
  },
  {
    img: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800&q=80',
    title: 'Pelayanan Medis Terpadu Daerah Kepulauan',
    desc: 'Skrining kesehatan berkala, imunisasi, dan edukasi sanitasi air bersih bagi warga desa terpencil di pesisir Konawe Kepulauan.',
  },
  {
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80',
    title: 'Inkubasi Wirausaha Pemuda Desa Binaan',
    desc: 'Pelatihan literasi keuangan digital dan pemasaran produk kerajinan tangan lokal melalui marketplace nasional.',
  },
]

export default function Research() {
  return (
    <div>
      <PageBanner
        title="Penelitian & Pengabdian Masyarakat"
        subtitle="Mendorong hilirisasi hasil riset unggulan maritim, mineral, dan kesehatan masyarakat kepulauan."
        breadcrumbs={['Penelitian']}
      />

      {/* Roster Pusat Penelitian: Editorial directory */}
      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Pusat Kajian dan Klaster Riset
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM) UHO mengkoordinasikan 6 fokus kajian strategis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchCenters.map((rc) => (
              <div key={rc.name} className="p-6 bg-white border border-[#E4E4E0] rounded flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#1D4ED8] mb-2">{rc.lead}</div>
                  <h3 className="text-base font-bold text-[#161618] mb-3 leading-snug">
                    {rc.name}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {rc.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jurnal Ilmiah */}
      <section id="jurnal" className="section bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Publikasi dan Jurnal Berkala Ilmiah
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Portal penerbitan artikel ilmiah peer-reviewed yang dikelola oleh universitas dan terindeks secara nasional maupun internasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {journals.map((j) => (
              <div key={j.name} className="p-6 bg-[#F8F8F6] border border-[#E4E4E0] rounded flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-[#1D4ED8]">{j.indexed}</span>
                    <span className="text-xs text-[#545458]">ISSN: {j.issn}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#161618] mb-2 leading-snug">
                    {j.name}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed mb-6">
                    {j.desc}
                  </p>
                </div>
                <div>
                  <a
                    href="https://journal.uho.ac.id"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:underline"
                  >
                    Buka Open Journal System (OJS) <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pengabdian Masyarakat */}
      <section id="pengabdian" className="section bg-[#F8F8F6] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618]">
              Inisiatif Pengabdian Masyarakat
            </h2>
            <p className="text-sm sm:text-base text-[#545458] mt-2">
              Penerapan langsung teknologi dan keilmuan akademisi UHO di kabupaten dan kota se-Sulawesi Tenggara.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {communityServices.map((p) => (
              <div key={p.title} className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
                <div className="h-48 bg-[#F0F0ED]">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-[#161618] text-base mb-2 leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#545458] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
