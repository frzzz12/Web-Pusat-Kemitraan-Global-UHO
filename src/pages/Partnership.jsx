import { useState, useRef } from 'react'
import PageBanner from '../components/PageBanner'
import {
  Plus, Pencil, Trash2, Upload, X, Search,
  FileText, Eye, Globe2, Building2, Check, File
} from 'lucide-react'

// ===== DATA =====
const initialInternational = [
  { id: 1, university: 'Kyushu University', country: 'Jepang', type: 'MoU', date: '2022-03-15', status: 'Active', docs: ['kyushu_mou_2022.pdf', 'kyushu_annex.pdf'] },
  { id: 2, university: 'University of Melbourne', country: 'Australia', type: 'MoA', date: '2021-07-20', status: 'Active', docs: ['melbourne_moa.pdf'] },
  { id: 3, university: 'Universiti Malaya', country: 'Malaysia', type: 'MoU', date: '2023-01-10', status: 'Active', docs: [] },
  { id: 4, university: 'Chiang Mai University', country: 'Thailand', type: 'MoU', date: '2020-09-05', status: 'Expired', docs: ['chiangmai_mou.pdf'] },
  { id: 5, university: 'Seoul National University', country: 'Korea Selatan', type: 'MoA', date: '2023-06-18', status: 'Active', docs: ['snu_moa.pdf', 'snu_addendum.pdf', 'snu_report.pdf'] },
]

const initialNational = [
  { id: 1, institution: 'Universitas Indonesia', city: 'Jakarta', type: 'MoU', date: '2022-05-10', status: 'Active', docs: ['ui_mou.pdf'] },
  { id: 2, institution: 'Institut Teknologi Bandung', city: 'Bandung', type: 'MoA', date: '2021-11-30', status: 'Active', docs: [] },
  { id: 3, institution: 'Universitas Hasanuddin', city: 'Makassar', type: 'MoU', date: '2023-03-25', status: 'Active', docs: ['unhas_mou.pdf', 'unhas_impl.pdf'] },
  { id: 4, institution: 'Pemerintah Provinsi Sulawesi Tenggara', city: 'Kendari', type: 'PKS', date: '2020-08-17', status: 'Expired', docs: ['pemprov_pks.pdf'] },
]

const sidebarItems = [
  { key: 'international', label: 'Internasional', icon: Globe2 },
  { key: 'national', label: 'Nasional', icon: Building2 },
]

// ===== STATUS BADGE =====
function StatusBadge({ status }) {
  const isActive = status === 'Active'
  return (
    <span className={`inline-flex items-center text-xs font-semibold px-2 py-0.5 rounded ${
      isActive ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEE2E2] text-[#991B1B]'
    }`}>
      {isActive ? 'Aktif' : 'Kedaluwarsa'}
    </span>
  )
}

// ===== DOCS VIEW MODAL (Quiet border, no backdrop blur) =====
function DocsModal({ docs, name, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Solid Dimmer, no glassmorphism */}
      <div className="absolute inset-0 bg-[#161618]/60" onClick={onClose} />
      <div className="relative bg-white border border-[#E4E4E0] shadow-xl w-full max-w-md rounded overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-[#E4E4E0] bg-[#F8F8F6]">
          <div>
            <h3 className="font-bold text-[#161618] text-sm">Dokumen Kerjasama</h3>
            <p className="text-xs text-[#545458] mt-0.5">{name}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded hover:bg-[#E4E4E0] text-[#545458] transition-colors">
            <X size={16} />
          </button>
        </div>
        <div className="p-5">
          {docs.length === 0 ? (
            <div className="text-center py-8 text-[#808085] text-sm">
              Belum ada berkas naskah kerjasama yang diunggah.
            </div>
          ) : (
            <ul className="space-y-2">
              {docs.map((doc, i) => (
                <li key={i} className="flex items-center gap-3 p-3 bg-[#F8F8F6] border border-[#E4E4E0] rounded">
                  <div className="w-8 h-8 bg-[#EFF6FF] text-[#1D4ED8] rounded flex items-center justify-center flex-shrink-0">
                    <FileText size={16} />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#161618] flex-1 truncate">{doc}</span>
                  <a
                    href="#"
                    onClick={(e) => { e.preventDefault(); alert(`Membuka berkas: ${doc}`) }}
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                  >
                    Unduh
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}

// ===== MULTI FILE UPLOAD =====
function FileUploadZone({ files, onChange }) {
  const fileRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const addFiles = (newFiles) => {
    const names = newFiles.map(f => f.name)
    onChange(prev => {
      const existing = new Set(prev)
      return [...prev, ...names.filter(n => !existing.has(n))]
    })
  }

  const removeFile = (name) => onChange(prev => prev.filter(f => f !== name))
  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    addFiles(Array.from(e.dataTransfer.files))
  }

  return (
    <div>
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
        className={`border-2 border-dashed rounded p-5 text-center cursor-pointer transition-colors ${
          dragging ? 'border-[#1D4ED8] bg-[#EFF6FF]' : 'border-[#E4E4E0] hover:border-[#1D4ED8] bg-[#F8F8F6]'
        }`}
      >
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,.doc,.docx"
          multiple
          className="hidden"
          onChange={e => addFiles(Array.from(e.target.files))}
        />
        <Upload size={22} className="text-[#545458] mx-auto mb-2" />
        <p className="text-sm font-medium text-[#161618]">
          Tarik berkas ke sini atau <span className="text-[#1D4ED8] underline">pilih dari perangkat</span>
        </p>
        <p className="text-xs text-[#808085] mt-1">Format PDF, DOC, atau DOCX (bisa memilih lebih dari satu file)</p>
      </div>

      {files.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {files.map((name, i) => (
            <li key={i} className="flex items-center gap-2 bg-[#F0F0ED] border border-[#E4E4E0] rounded px-3 py-2 text-xs">
              <File size={13} className="text-[#1D4ED8] flex-shrink-0" />
              <span className="font-medium text-[#161618] flex-1 truncate">{name}</span>
              <button
                type="button"
                onClick={() => removeFile(name)}
                className="text-[#808085] hover:text-[#DC2626] transition-colors"
                aria-label="Hapus file"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// ===== FORM MODAL =====
function PartnerModal({ mode, data, type, onClose, onSave }) {
  const isIntl = type === 'international'
  const [form, setForm] = useState({
    university: data?.university || '',
    institution: data?.institution || '',
    country: data?.country || '',
    city: data?.city || '',
    type: data?.type || 'MoU',
    date: data?.date || '',
    status: data?.status || 'Active',
  })
  const [files, setFiles] = useState(data?.docs || [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#161618]/60" onClick={onClose} />
      <div className="relative bg-white border border-[#E4E4E0] shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto rounded">
        <div className="flex items-center justify-between p-5 border-b border-[#E4E4E0] sticky top-0 bg-white z-10">
          <h3 className="font-bold text-[#161618] text-base">
            {mode === 'add' ? 'Tambah Data' : 'Sunting Data'} Kemitraan {isIntl ? 'Internasional' : 'Nasional'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded hover:bg-[#F0F0ED] text-[#545458] transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={e => { e.preventDefault(); onSave({ ...form, docs: files }) }} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#161618] mb-1.5">
              {isIntl ? 'Nama Universitas Mitra *' : 'Nama Lembaga / Institusi *'}
            </label>
            <input
              required
              type="text"
              value={isIntl ? form.university : form.institution}
              onChange={e => setForm(f => ({ ...f, [isIntl ? 'university' : 'institution']: e.target.value }))}
              placeholder={isIntl ? 'cth: Kyushu University' : 'cth: Universitas Indonesia'}
              className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#161618] mb-1.5">
                {isIntl ? 'Negara Mitra *' : 'Kota / Domisili *'}
              </label>
              <input
                required
                type="text"
                value={isIntl ? form.country : form.city}
                onChange={e => setForm(f => ({ ...f, [isIntl ? 'country' : 'city']: e.target.value }))}
                placeholder={isIntl ? 'cth: Jepang' : 'cth: Jakarta'}
                className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#161618] mb-1.5">
                Jenis Dokumen *
              </label>
              <select
                value={form.type}
                onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option>MoU</option>
                <option>MoA</option>
                <option>PKS</option>
                <option>LoI</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#161618] mb-1.5">
                Tanggal Penandatanganan *
              </label>
              <input
                required
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#161618] mb-1.5">
                Status Kerjasama *
              </label>
              <select
                value={form.status}
                onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
                className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="Active">Active (Aktif)</option>
                <option value="Expired">Expired (Kedaluwarsa)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#161618] mb-1.5">
              Naskah Perjanjian Kerjasama (Multi Dokumen)
            </label>
            <FileUploadZone files={files} onChange={setFiles} />
          </div>

          <div className="flex gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              {mode === 'add' ? 'Simpan Data Baru' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ===== PARTNER TABLE (App Screen rules) =====
function PartnerTable({ type, data, onAdd, onEdit, onDelete, onViewDocs }) {
  const isIntl = type === 'international'
  const [search, setSearch] = useState('')

  const filtered = data.filter(row => {
    const name = isIntl ? row.university : row.institution
    const loc = isIntl ? row.country : row.city
    const q = search.toLowerCase()
    return name?.toLowerCase().includes(q) || loc?.toLowerCase().includes(q) || row.type?.toLowerCase().includes(q)
  })

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div className="relative w-full sm:w-80">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#808085]" />
          <input
            type="text"
            placeholder="Cari universitas, kota, atau jenis MoU..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#E4E4E0] rounded text-[#161618] focus:outline-none focus:border-[#1D4ED8]"
          />
        </div>
        <button
          onClick={onAdd}
          className="btn-primary text-xs py-2 px-4"
        >
          <Plus size={14} /> Tambah Data Mitra
        </button>
      </div>

      <div className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-[#F8F8F6] border-b border-[#E4E4E0] text-xs font-semibold text-[#545458]">
                <th className="px-4 py-3 w-10">No</th>
                <th className="px-4 py-3">{isIntl ? 'Nama Universitas' : 'Nama Lembaga'}</th>
                <th className="px-4 py-3 hidden sm:table-cell">{isIntl ? 'Negara' : 'Kota / Wilayah'}</th>
                <th className="px-4 py-3">Dokumen</th>
                <th className="px-4 py-3 hidden md:table-cell">Tanggal</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Berkas</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E0]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-10 text-[#808085] text-sm">
                    Tidak ditemukan data kemitraan yang cocok.
                  </td>
                </tr>
              ) : (
                filtered.map((row, i) => (
                  <tr key={row.id} className="hover:bg-[#F8F8F6] transition-colors">
                    <td className="px-4 py-3 text-[#545458] text-xs">{i + 1}</td>
                    <td className="px-4 py-3 font-semibold text-[#161618]">{isIntl ? row.university : row.institution}</td>
                    <td className="px-4 py-3 text-[#545458] hidden sm:table-cell">{isIntl ? row.country : row.city}</td>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-xs text-[#1D4ED8] bg-[#EFF6FF] px-2 py-0.5 rounded">
                        {row.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[#545458] text-xs hidden md:table-cell">
                      {row.date ? new Date(row.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-3">
                      {row.docs?.length > 0 ? (
                        <button
                          onClick={() => onViewDocs(row)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#1D4ED8] font-semibold hover:underline"
                        >
                          <Eye size={13} />
                          <span>Lihat Selengkapnya ({row.docs.length})</span>
                        </button>
                      ) : (
                        <span className="text-xs text-[#808085]">Tidak ada berkas</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onEdit(row)}
                          className="p-1.5 text-[#545458] hover:text-[#1D4ED8] hover:bg-[#F0F0ED] rounded transition-colors"
                          title="Sunting"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => onDelete(row.id)}
                          className="p-1.5 text-[#545458] hover:text-[#DC2626] hover:bg-[#FEE2E2] rounded transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {filtered.length > 0 && (
          <div className="px-4 py-3 border-t border-[#E4E4E0] text-xs text-[#545458] bg-[#F8F8F6]">
            Menampilkan {filtered.length} dari total {data.length} data kerjasama
          </div>
        )}
      </div>
    </div>
  )
}

// ===== MAIN PAGE =====
export default function Partnership() {
  const [activeTab, setActiveTab] = useState('international')
  const [intlData, setIntlData] = useState(initialInternational)
  const [natData, setNatData] = useState(initialNational)
  const [modal, setModal] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [docsModal, setDocsModal] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const data = activeTab === 'international' ? intlData : natData
  const setData = activeTab === 'international' ? setIntlData : setNatData

  const handleSave = (form) => {
    if (modal.mode === 'add') {
      const newId = Math.max(0, ...data.map(d => d.id)) + 1
      setData(prev => [...prev, { ...form, id: newId }])
      showToast('Data kemitraan baru berhasil disimpan.')
    } else {
      setData(prev => prev.map(d => d.id === modal.data.id ? { ...form, id: d.id } : d))
      showToast('Data kemitraan berhasil diperbarui.')
    }
    setModal(null)
  }

  const handleDeleteConfirm = () => {
    setData(prev => prev.filter(d => d.id !== deleteConfirm))
    setDeleteConfirm(null)
    showToast('Data kemitraan telah dihapus.')
  }

  return (
    <div>
      <PageBanner
        title="Kerjasama & Kemitraan Strategis"
        subtitle="Manajemen data naskah kesepahaman (MoU) dan perjanjian kerjasama (MoA) UHO dengan mitra global dan nasional."
        breadcrumbs={['Kemitraan']}
      />

      {/* Main app screen area: sidebar full left */}
      <div className="flex flex-col md:flex-row bg-[#F8F8F6] border-b border-[#E4E4E0]">
        {/* SIDEBAR: Full to left, app screen quiet borders */}
        <aside className="md:w-60 flex-shrink-0 bg-white border-r border-[#E4E4E0]">
          <div className="p-4 border-b border-[#E4E4E0]">
            <span className="text-xs font-bold text-[#161618] uppercase tracking-wider">
              Kategori Kemitraan
            </span>
          </div>

          <nav className="p-2 space-y-1">
            {sidebarItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-semibold transition-colors ${
                  activeTab === key
                    ? 'bg-[#0F2460] text-white'
                    : 'text-[#161618] hover:bg-[#F8F8F6]'
                }`}
              >
                <Icon size={16} />
                <span className="flex-1 text-left">{label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-[#E4E4E0] space-y-3 bg-[#F8F8F6]">
            <p className="text-xs font-bold text-[#161618] uppercase tracking-wider">
              Statistik Berjalan
            </p>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#545458]">
                <span>Total Kerjasama</span>
                <span className="font-bold text-[#161618]">{data.length}</span>
              </div>
              <div className="flex justify-between text-[#545458]">
                <span>Status Aktif</span>
                <span className="font-bold text-[#166534]">{data.filter(d => d.status === 'Active').length}</span>
              </div>
              <div className="flex justify-between text-[#545458]">
                <span>Kedaluwarsa</span>
                <span className="font-bold text-[#991B1B]">{data.filter(d => d.status === 'Expired').length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CRUD CONTENT */}
        <main className="flex-1 min-w-0 p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#161618]">
              {activeTab === 'international' ? 'Daftar Kemitraan Internasional' : 'Daftar Kemitraan Nasional'}
            </h2>
            <p className="text-sm text-[#545458] mt-1">
              {activeTab === 'international'
                ? 'Arsip naskah kerjasama universitas, lembaga riset, dan konsorsium luar negeri.'
                : 'Arsip naskah kerjasama kementerian, pemerintah daerah, BUMN, dan universitas dalam negeri.'}
            </p>
          </div>

          <PartnerTable
            type={activeTab}
            data={data}
            onAdd={() => setModal({ mode: 'add', data: null })}
            onEdit={(row) => setModal({ mode: 'edit', data: row })}
            onDelete={(id) => setDeleteConfirm(id)}
            onViewDocs={(row) => setDocsModal(row)}
          />
        </main>
      </div>

      {/* Floating Toast notification */}
      {toast && (
        <div className="fixed top-24 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded bg-[#0F2460] text-white text-sm font-medium shadow-lg">
          <Check size={16} className="text-[#FACC15]" /> {toast}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#161618]/60" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white border border-[#E4E4E0] shadow-xl p-6 max-w-sm w-full rounded">
            <h3 className="font-bold text-[#161618] text-base mb-2">Hapus Data Kemitraan?</h3>
            <p className="text-sm text-[#545458] leading-relaxed mb-6">
              Data yang dihapus tidak dapat dipulihkan kembali dari sistem arsip kemitraan.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="btn-secondary flex-1 py-2 text-xs"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="btn-primary flex-1 py-2 text-xs bg-[#DC2626] hover:bg-[#B91C1C]"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Docs Modal */}
      {docsModal && (
        <DocsModal
          docs={docsModal.docs}
          name={docsModal.university || docsModal.institution}
          onClose={() => setDocsModal(null)}
        />
      )}

      {/* Form Add/Edit Modal */}
      {modal && (
        <PartnerModal
          mode={modal.mode}
          data={modal.data}
          type={activeTab}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
