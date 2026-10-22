import { useState } from 'react'
import PageBanner from '../components/PageBanner'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div>
      <PageBanner
        title="Kontak & Pusat Layanan Kampus"
        subtitle="Alamat resmi, saluran komunikasi helpdesk terpadu, dan formulir pengaduan masyarakat Universitas Halu Oleo."
        breadcrumbs={['Kontak']}
      />

      <section className="section bg-[#F8F8F6]">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Information Column: Editorial, no identical icon squares */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-[#161618] mb-3">
                  Pusat Layanan Informasi Terpadu (PLIT) UHO
                </h2>
                <p className="text-sm sm:text-base text-[#545458] leading-relaxed">
                  Layanan administrasi persuratan, verifikasi ijazah, dan informasi pendaftaran mahasiswa baru dibuka pada hari kerja resmi.
                </p>
              </div>

              <div className="bg-white border border-[#E4E4E0] rounded divide-y divide-[#E4E4E0]">
                <div className="p-5 flex items-start gap-4">
                  <MapPin size={20} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#161618] mb-1">Alamat Kampus Utama</div>
                    <div className="text-sm text-[#545458] leading-relaxed">
                      Gedung Rektorat Universitas Halu Oleo<br />
                      Jl. H.E.A. Mokodompit, Kambu, Kota Kendari<br />
                      Sulawesi Tenggara, Kode Pos 93232
                    </div>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Phone size={20} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#161618] mb-1">Telepon & Faksimili</div>
                    <div className="text-sm text-[#545458] space-y-0.5">
                      <div>(0401) 3193737 (Sentral Kampus)</div>
                      <div>(0401) 3191342 (Faks Biro Administrasi)</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Mail size={20} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#161618] mb-1">Surat Elektronik (Email)</div>
                    <div className="text-sm text-[#545458] space-y-0.5">
                      <div>info@uho.ac.id (Layanan Umum)</div>
                      <div>humas@uho.ac.id (Hubungan Masyarakat)</div>
                    </div>
                  </div>
                </div>

                <div className="p-5 flex items-start gap-4">
                  <Clock size={20} className="text-[#1D4ED8] flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-[#161618] mb-1">Jam Operasional Kantor</div>
                    <div className="text-sm text-[#545458] space-y-0.5">
                      <div>Senin – Kamis: 07.30 – 16.00 WITA</div>
                      <div>Jumat: 07.30 – 11.30 WITA</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E4E4E0] rounded p-6 sm:p-10">
                <h3 className="text-xl font-bold text-[#161618] mb-2">
                  Kirim Pesan ke Humas UHO
                </h3>
                <p className="text-sm text-[#545458] mb-6">
                  Silakan sampaikan pertanyaan atau permintaan informasi resmi melalui formulir di bawah ini.
                </p>

                {sent && (
                  <div className="mb-6 p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded flex items-center gap-3 text-[#1D4ED8] text-sm">
                    <CheckCircle2 size={18} />
                    <span>Pesan Anda telah berhasil dikirimkan. Tim Humas UHO akan menindaklanjuti via email.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#161618] mb-1.5">
                        Nama Lengkap *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Nama sesuai KTP"
                        className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3.5 py-2.5 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#161618] mb-1.5">
                        Alamat Email Aktif *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="contoh@email.com"
                        className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3.5 py-2.5 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#161618] mb-1.5">
                      Kategori Pertanyaan *
                    </label>
                    <select
                      id="contact-subject"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3.5 py-2.5 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
                    >
                      <option value="">Pilih topik pertanyaan...</option>
                      <option>Penerimaan Mahasiswa Baru (SNBP/SNBT/SM-UHO)</option>
                      <option>Verifikasi Ijazah & Transkrip Nilai</option>
                      <option>Informasi Beasiswa & UKT</option>
                      <option>Kerjasama Kemitraan & Riset</option>
                      <option>Pertanyaan Umum Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#161618] mb-1.5">
                      Isi Pesan atau Pertanyaan *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Jelaskan kebutuhan informasi Anda dengan jelas..."
                      className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3.5 py-2.5 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                  >
                    <Send size={15} /> Kirim Pesan Sekarang
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section: Clean Editorial Frame */}
      <section className="section-sm bg-[#FFFFFF] border-t border-[#E4E4E0]">
        <div className="container-xl">
          <div className="bg-[#F8F8F6] border border-[#E4E4E0] rounded p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-[#161618] mb-2">
                Lokasi Kampus Bumi Mokodompit UHO
              </h3>
              <p className="text-sm text-[#545458] max-w-lg">
                Berada di kawasan strategis Kambu, Kota Kendari dengan luas kampus lebih dari 250 hektar dilengkapi fasilitas ruang terbuka hijau.
              </p>
            </div>
            <div>
              <a
                href="https://maps.google.com/?q=Universitas+Halu+Oleo+Kendari"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Buka Navigasi Google Maps &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
