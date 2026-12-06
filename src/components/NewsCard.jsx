import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export const newsData = [
  {
    id: 1,
    category: 'Akademik',
    title: 'UHO Raih Akreditasi Unggul dari BAN-PT untuk 12 Program Studi',
    excerpt: 'Universitas Halu Oleo berhasil meraih akreditasi Unggul dari Badan Akreditasi Nasional Perguruan Tinggi (BAN-PT) untuk 12 program studi unggulan.',
    date: '18 Oktober 2024',
    image: '/news/news-1.jpg',
    author: 'Humas UHO',
  },
  {
    id: 2,
    category: 'Penelitian',
    title: 'Peneliti UHO Kembangkan Teknologi Pengolahan Rumput Laut Bernilai Tinggi',
    excerpt: 'Tim peneliti dari Fakultas Perikanan dan Ilmu Kelautan UHO berhasil mengembangkan teknologi baru dalam pengolahan rumput laut menjadi produk bernilai ekspor.',
    date: '15 Oktober 2024',
    image: '/news/news-2.svg',
    author: 'Humas UHO',
  },
  {
    id: 3,
    category: 'Kemahasiswaan',
    title: 'Mahasiswa UHO Juara 1 Kompetisi Inovasi Teknologi Nasional 2024',
    excerpt: 'Tim mahasiswa UHO dari Fakultas Teknik berhasil menyabet juara pertama dalam Kompetisi Inovasi Teknologi Nasional yang diselenggarakan di Jakarta.',
    date: '12 Oktober 2024',
    image: '/news/news-3.svg',
    author: 'Humas UHO',
  },
  {
    id: 4,
    category: 'Kerjasama',
    title: 'UHO Tanda Tangani MoU dengan Universitas di Jepang untuk Program Beasiswa',
    excerpt: 'Universitas Halu Oleo resmi menjalin kerjasama dengan Universitas Kyushu, Jepang dalam program pertukaran mahasiswa dan beasiswa penelitian bersama.',
    date: '10 Oktober 2024',
    image: '/news/news-4.jpg',
    author: 'Humas UHO',
  },
  {
    id: 5,
    category: 'Acara Kampus',
    title: 'Dies Natalis ke-62 UHO: Komitmen Menuju Universitas Kelas Dunia',
    excerpt: 'Universitas Halu Oleo merayakan Dies Natalis ke-62 dengan serangkaian kegiatan akademik dan budaya yang meriah, mengusung tema transformasi digital.',
    date: '8 Oktober 2024',
    image: '/news/news-5.jpg',
    author: 'Humas UHO',
  },
  {
    id: 6,
    category: 'Akademik',
    title: 'Program Doktor UHO Terima 50 Mahasiswa Baru Semester Ganjil 2024/2025',
    excerpt: 'Program Pascasarjana Universitas Halu Oleo membuka penerimaan mahasiswa baru untuk jenjang Doktor dengan kuota 50 mahasiswa dari berbagai program studi.',
    date: '5 Oktober 2024',
    image: '/news/news-6.svg',
    author: 'Humas UHO',
  },
]

export default function NewsCard({ news, featured = false }) {
  return (
    <Link
      to={`/news/${news.id}`}
      className={`group block bg-white border border-[#E4E4E0] transition-colors hover:border-[#1D4ED8] ${
        featured ? 'md:grid md:grid-cols-2' : ''
      }`}
    >
      <div className={`overflow-hidden bg-[#F0F0ED] ${featured ? 'h-64 md:h-full' : 'h-48'}`}>
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
        />
      </div>
      <div className="p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#545458] mb-2 font-medium">
            <span>{news.category}</span>
            <span>&bull;</span>
            <span>{news.date}</span>
          </div>
          <h3 className={`font-bold text-[#161618] group-hover:text-[#1D4ED8] transition-colors leading-snug mb-3 ${
            featured ? 'text-xl' : 'text-base'
          }`}>
            {news.title}
          </h3>
          <p className="text-sm text-[#545458] line-clamp-2 leading-relaxed mb-4">
            {news.excerpt}
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8]">
          Baca Berita Lengkap <ArrowRight size={14} />
        </div>
      </div>
    </Link>
  )
}
