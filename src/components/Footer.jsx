import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'

const footerLinks = {
  'Profil & Lembaga': [
    { label: 'Tentang Universitas', path: '/about' },
    { label: 'Visi dan Misi', path: '/about#visi-misi' },
    { label: 'Sejarah Singkat', path: '/about#sejarah' },
    { label: 'Pimpinan Universitas', path: '/about#struktur' },
  ],
  'Akademik & Riset': [
    { label: 'Fakultas & Program Studi', path: '/academics' },
    { label: 'Penerimaan Mahasiswa', path: '/admission' },
    { label: 'Pusat Penelitian', path: '/research' },
    { label: 'Jurnal Ilmiah UHO', path: '/research#jurnal' },
  ],
  'Kemitraan & Layanan': [
    { label: 'Kemitraan Internasional', path: '/partnership/international' },
    { label: 'Kemitraan Nasional', path: '/partnership/national' },
    { label: 'Organisasi Mahasiswa', path: '/student-life' },
    { label: 'Beasiswa Kuliah', path: '/student-life#beasiswa' },
  ],
  'Akses Cepat': [
    { label: 'Kontak & Lokasi', path: '/contact' },
    { label: 'Portal SIAKAD', path: '#' },
    { label: 'Perpustakaan Digital', path: '/academics#perpustakaan' },
    { label: 'Pengabdian Masyarakat', path: '/research#pengabdian' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#FFCC15] text-[#0F2460] pt-16 sm:pt-20">
      {/* Main Footer Links */}
      <div className="container-xl pb-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Identity column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo-uho.png"
                alt="Logo Universitas Halu Oleo"
                className="w-10 h-10 object-contain flex-shrink-0"
              />
              <span className="font-bold text-base text-[#0F2460]">Universitas Halu Oleo</span>
            </div>
            <p className="text-sm text-[#0F2460]/85 leading-relaxed max-w-sm font-normal">
              Perguruan Tinggi Negeri terakreditasi di Kota Kendari, Sulawesi Tenggara. Berkomitmen mengembangkan ilmu pengetahuan, teknologi, dan kebudayaan maritim Indonesia Timur.
            </p>
            <div className="text-sm text-[#0F2460]/90 space-y-2.5 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-[#0F2460] flex-shrink-0 mt-0.5" />
                <span>Jl. H.E.A. Mokodompit, Kampus Bumi Mokodompit, Kendari 93231</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-[#0F2460] flex-shrink-0" />
                <span>(0401) 3193737 / 3191342</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-[#0F2460] flex-shrink-0" />
                <span>info@uho.ac.id</span>
              </div>
            </div>
          </div>

          {/* Nav links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-bold text-[#0F2460] mb-4">{category}</h3>
              <ul className="space-y-2.5 text-sm">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-[#0F2460]/80 hover:text-[#0F2460] hover:underline font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Designed Close: Large name display per craft laws */}
      <div className="border-t border-[#0F2460]/15 py-6 sm:py-8 bg-black/[0.04]">
        <div className="container-xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#0F2460]/75 font-medium">
          <div>
            &copy; {new Date().getFullYear()} Universitas Halu Oleo. Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex gap-6">
            <Link to="/contact" className="hover:text-[#0F2460] hover:underline transition-colors">Peta Kampus</Link>
            <Link to="/about" className="hover:text-[#0F2460] hover:underline transition-colors">Struktur Organisasi</Link>
            <a href="https://uho.ac.id" className="hover:text-[#0F2460] hover:underline transition-colors">Portal Resmi</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
