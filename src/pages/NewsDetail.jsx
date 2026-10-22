import { useParams, Link } from 'react-router-dom'
import { newsData } from '../components/NewsCard'
import NewsCard from '../components/NewsCard'
import { Calendar, User, ArrowLeft, Bookmark } from 'lucide-react'

export default function NewsDetail() {
  const { id } = useParams()
  const news = newsData.find((n) => n.id === Number(id)) || newsData[0]
  const related = newsData.filter((n) => n.id !== news.id).slice(0, 3)

  return (
    <div>
      {/* Header Banner: Solid dark ground */}
      <section className="bg-[#0F2460] text-white pt-28 pb-14 md:pt-36 md:pb-16">
        <div className="container-xl max-w-4xl">
          <nav className="flex items-center gap-2 text-xs text-white/60 mb-4">
            <Link to="/" className="hover:text-white transition-colors">Beranda</Link>
            <span>/</span>
            <span className="text-white">Warta & Berita</span>
          </nav>
          
          <div className="text-xs font-semibold text-[#FACC15] mb-3">
            {news.category}
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight mb-4 text-white">
            {news.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-white/75 pt-2 border-t border-white/10">
            <span className="flex items-center gap-1.5"><Calendar size={13} /> {news.date}</span>
            <span className="flex items-center gap-1.5"><User size={13} /> {news.author}</span>
          </div>
        </div>
      </section>

      {/* Main Content Article */}
      <article className="section-sm bg-[#F8F8F6]">
        <div className="container-xl max-w-4xl">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#E4E4E0]">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              <ArrowLeft size={15} /> Kembali ke Beranda
            </Link>
            <div className="text-xs text-[#545458]">
              Bagian Hubungan Masyarakat UHO
            </div>
          </div>

          {/* Hero picture */}
          <div className="bg-[#F0F0ED] rounded overflow-hidden mb-10">
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-80 sm:h-[420px] object-cover"
            />
          </div>

          {/* Body text */}
          <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-10 space-y-6 text-[#161618] leading-relaxed text-base sm:text-lg">
            <p className="font-semibold text-lg sm:text-xl text-[#161618] leading-snug">
              {news.excerpt}
            </p>
            <p className="text-sm sm:text-base text-[#545458] leading-relaxed">
              Universitas Halu Oleo (UHO) secara berkelanjutan terus memacu peningkatan kualitas pengajaran, riset saintifik, dan tata kelola perguruan tinggi berbasis capaian akreditasi internasional. Upaya kolaboratif sivitas akademika diarahkan untuk menjawab kebutuhan masyarakat Sulawesi Tenggara sekaligus memperkuat eksistensi di kancah nasional.
            </p>
            <p className="text-sm sm:text-base text-[#545458] leading-relaxed">
              Rektor Universitas Halu Oleo menegaskan bahwa torehan prestasi akademik ini merupakan wujud dedikasi kolektif dosen, tenaga kependidikan, serta mahasiswa. Standar mutu pengajaran dan publikasi bereputasi terus didorong melalui pengalokasian dana riset dan kemitraan luar negeri.
            </p>
            <p className="text-sm sm:text-base text-[#545458] leading-relaxed">
              Dengan berbagai lompatan capaian ini, UHO optimis melangkah dalam mewujudkan visinya sebagai universitas unggul berwawasan lingkungan pesisir dan perdesaan pada tahun 2030, serta senantiasa memberikan kemanfaatan nyata bagi pembangunan daerah dan bangsa.
            </p>
          </div>

          {/* Related News */}
          <div className="mt-16 pt-10 border-t border-[#E4E4E0]">
            <h2 className="text-2xl font-bold text-[#161618] mb-6">
              Berita Kampus Terkait
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((n) => (
                <NewsCard key={n.id} news={n} />
              ))}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
