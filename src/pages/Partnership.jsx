import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { initialInternational, initialNational } from '../data/partnerships'
import {
  Plus, X, Search, Filter, RotateCcw,
  FileText, Eye, Globe2, Building2, Check, ExternalLink
} from 'lucide-react'

const sidebarItems = [
  { key: 'international', label: 'Internasional', icon: Globe2 },
  { key: 'national', label: 'Nasional', icon: Building2 },
]

// ===== DOCS VIEW MODAL (Quiet border, no backdrop blur) =====
function DocsModal({ partner, onClose }) {
  const name = partner.university || partner.institution
  const docs = partner.docs || []

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Solid Dimmer, no glassmorphism */}
      <div className="absolute inset-0 bg-[#161618]/60" onClick={onClose} />
      <div className="relative bg-white border border-[#E4E4E0] shadow-xl w-full max-w-2xl max-h-[88vh] flex flex-col rounded overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 p-5 border-b border-[#E4E4E0] bg-[#F8F8F6] flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {partner.logo && (
              <div className="w-12 h-12 bg-white border border-[#E4E4E0] rounded p-1.5 flex items-center justify-center flex-shrink-0">
                <img
                  src={partner.logo}
                  alt={name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            )}
            <div className="min-w-0">
              <h3 className="font-bold text-[#0A0A0A] text-base truncate">{name}</h3>
              <p className="text-xs text-[#52525B] mt-0.5 font-medium">
                Rincian dokumen kerjasama
                {partner.country ? ` · ${partner.country} (${partner.region})` : ''}
                {partner.category ? ` · ${partner.category} (${partner.city})` : ''}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-[#E4E4E0] text-[#52525B] transition-colors flex-shrink-0"
            aria-label="Tutup modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Documents List */}
        <div className="p-6 overflow-y-auto space-y-4">
          {docs.length === 0 ? (
            <div className="text-center py-10 text-[#71717A] text-sm">
              Belum ada berkas naskah kerjasama yang terdata.
            </div>
          ) : (
            docs.map((doc, i) => {
              const isObj = typeof doc === 'object' && doc !== null
              const nomor = isObj ? (doc.nomor || '-') : '-'
              const scope = isObj ? (doc.scope || '-') : '-'
              const implementasi = isObj ? (doc.implementasi || '-') : '-'
              const kedaluarsa = isObj ? (doc.kedaluarsa || '-') : '-'
              const driveUrl = isObj ? (doc.driveUrl || '#') : '#'
              const title = isObj ? (doc.title || `Dokumen Kerjasama #${i + 1}`) : doc

              return (
                <div key={i} className="border border-[#E4E4E0] bg-[#F8F8F6] rounded p-4 text-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E4E4E0]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText size={16} className="text-[#1D4ED8] flex-shrink-0" />
                      <span className="font-bold text-sm text-[#0A0A0A] truncate">{title}</span>
                    </div>

                    {driveUrl && driveUrl !== '#' ? (
                      <a
                        href={driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-xs text-[#1D4ED8] bg-white border border-[#E4E4E0] hover:border-[#1D4ED8] px-3 py-1.5 rounded transition-colors w-fit flex-shrink-0"
                      >
                        <ExternalLink size={13} />
                        Lihat Dokumen
                      </a>
                    ) : (
                      <span className="text-[#71717A] text-xs flex-shrink-0">Link tidak tersedia</span>
                    )}
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <span className="text-[#52525B] font-medium block">Nomor:</span>
                        <span className="font-semibold text-[#0A0A0A] block mt-0.5">{nomor}</span>
                      </div>
                      <div>
                        <span className="text-[#52525B] font-medium block">Kedaluarsa:</span>
                        <span className="font-semibold text-[#0A0A0A] block mt-0.5">{kedaluarsa}</span>
                      </div>
                    </div>

                    <div>
                      <span className="text-[#52525B] font-medium block">Scope:</span>
                      <p className="text-[#0A0A0A] mt-0.5 leading-relaxed">{scope}</p>
                    </div>

                    <div>
                      <span className="text-[#52525B] font-medium block">Implementasi:</span>
                      <p className="text-[#0A0A0A] mt-0.5 leading-relaxed">{implementasi}</p>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E4E4E0] bg-[#F8F8F6] flex justify-end flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary py-1.5 px-4 text-xs"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}

// ===== MULTI DOC INPUT SECTION =====
function DocInputSection({ docs, onChange }) {
  const [showAdd, setShowAdd] = useState(false)
  const [newDoc, setNewDoc] = useState({
    title: '',
    nomor: '',
    scope: '',
    implementasi: '',
    kedaluarsa: '',
    driveUrl: '',
  })

  const handleAdd = () => {
    if (!newDoc.nomor && !newDoc.title) return
    onChange([...docs, { ...newDoc, title: newDoc.title || `Dokumen ${newDoc.nomor}` }])
    setNewDoc({ title: '', nomor: '', scope: '', implementasi: '', kedaluarsa: '', driveUrl: '' })
    setShowAdd(false)
  }

  const handleRemove = (index) => {
    onChange(docs.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-[#0A0A0A]">
          Naskah Dokumen Kerjasama ({docs.length})
        </label>
        <button
          type="button"
          onClick={() => setShowAdd(!showAdd)}
          className="text-xs font-semibold text-[#1D4ED8] hover:underline flex items-center gap-1"
        >
          <Plus size={13} /> {showAdd ? 'Batal Tambah' : 'Tambah Dokumen'}
        </button>
      </div>

      {showAdd && (
        <div className="p-3 bg-[#F8F8F6] border border-[#E4E4E0] rounded space-y-2.5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-[#52525B] block mb-1">Judul Dokumen</label>
              <input
                type="text"
                placeholder="cth: Nota Kesepahaman (MoU)"
                value={newDoc.title}
                onChange={e => setNewDoc(d => ({ ...d, title: e.target.value }))}
                className="w-full bg-white border border-[#E4E4E0] rounded px-2.5 py-1.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#52525B] block mb-1">Nomor Dokumen *</label>
              <input
                type="text"
                placeholder="cth: 012/UN29/KS/2026"
                value={newDoc.nomor}
                onChange={e => setNewDoc(d => ({ ...d, nomor: e.target.value }))}
                className="w-full bg-white border border-[#E4E4E0] rounded px-2.5 py-1.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-[#52525B] block mb-1">Kedaluarsa *</label>
              <input
                type="text"
                placeholder="cth: 15 Maret 2029"
                value={newDoc.kedaluarsa}
                onChange={e => setNewDoc(d => ({ ...d, kedaluarsa: e.target.value }))}
                className="w-full bg-white border border-[#E4E4E0] rounded px-2.5 py-1.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-[#52525B] block mb-1">Link Google Drive</label>
              <input
                type="url"
                placeholder="https://drive.google.com/..."
                value={newDoc.driveUrl}
                onChange={e => setNewDoc(d => ({ ...d, driveUrl: e.target.value }))}
                className="w-full bg-white border border-[#E4E4E0] rounded px-2.5 py-1.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#52525B] block mb-1">Scope</label>
            <input
              type="text"
              placeholder="cth: Pertukaran mahasiswa, riset bersama..."
              value={newDoc.scope}
              onChange={e => setNewDoc(d => ({ ...d, scope: e.target.value }))}
              className="w-full bg-white border border-[#E4E4E0] rounded px-2.5 py-1.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-[#52525B] block mb-1">Implementasi</label>
            <input
              type="text"
              placeholder="cth: Program exchange 5 mahasiswa tahunan..."
              value={newDoc.implementasi}
              onChange={e => setNewDoc(d => ({ ...d, implementasi: e.target.value }))}
              className="w-full bg-white border border-[#E4E4E0] rounded px-2.5 py-1.5 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleAdd}
              className="btn-primary py-1 px-3 text-xs"
            >
              Simpan Dokumen ke List
            </button>
          </div>
        </div>
      )}

      {docs.length > 0 ? (
        <ul className="space-y-1.5">
          {docs.map((doc, idx) => (
            <li key={idx} className="flex items-center justify-between p-2.5 bg-[#F8F8F6] border border-[#E4E4E0] rounded text-xs">
              <div className="min-w-0 flex-1 pr-2">
                <span className="font-semibold text-[#0A0A0A] block truncate">
                  {typeof doc === 'object' ? (doc.title || doc.nomor) : doc}
                </span>
                {typeof doc === 'object' && doc.nomor && (
                  <span className="text-[11px] text-[#52525B] block truncate">
                    No: {doc.nomor} &bull; Kedaluarsa: {doc.kedaluarsa || '-'}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-[#71717A] hover:text-[#DC2626] p-1 transition-colors"
                title="Hapus"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs text-[#71717A]">Belum ada dokumen yang ditambahkan.</p>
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
    region: data?.region || (isIntl ? 'Asia' : ''),
    city: data?.city || '',
    category: data?.category || (isIntl ? '' : 'Universitas'),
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
          <h3 className="font-bold text-[#0A0A0A] text-base">
            {mode === 'add' ? 'Tambah Data' : 'Sunting Data'} Kemitraan {isIntl ? 'Internasional' : 'Nasional'}
          </h3>
          <button onClick={onClose} className="p-1.5 rounded hover:bg-[#F0F0ED] text-[#52525B] transition-colors">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={e => { e.preventDefault(); onSave({ ...form, docs: files }) }} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
              {isIntl ? 'Nama Universitas / Institusi Mitra *' : 'Nama Lembaga / Institusi *'}
            </label>
            <input
              required
              type="text"
              value={isIntl ? form.university : form.institution}
              onChange={e => setForm(f => ({ ...f, [isIntl ? 'university' : 'institution']: e.target.value }))}
              placeholder={isIntl ? 'cth: Kyushu University' : 'cth: Universitas Indonesia'}
              className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
            />
          </div>

          {isIntl ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Negara Mitra *
                </label>
                <input
                  required
                  type="text"
                  value={form.country}
                  onChange={e => setForm(f => ({ ...f, country: e.target.value }))}
                  placeholder="cth: Jepang"
                  className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Region / Kawasan *
                </label>
                <select
                  value={form.region}
                  onChange={e => setForm(f => ({ ...f, region: e.target.value }))}
                  className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
                >
                  <option value="Asia">Asia</option>
                  <option value="Australia & Oseania">Australia &amp; Oseania</option>
                  <option value="Eropa">Eropa</option>
                  <option value="Amerika">Amerika</option>
                  <option value="Afrika">Afrika</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Kota / Wilayah Domisili *
                </label>
                <input
                  required
                  type="text"
                  value={form.city}
                  onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                  placeholder="cth: Kendari / Jakarta"
                  className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                  Kategori Mitra *
                </label>
                <select
                  value={form.category}
                  onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                  className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
                >
                  <option value="Universitas">Universitas</option>
                  <option value="Lembaga Pemerintah">Lembaga Pemerintah</option>
                  <option value="Swasta">Swasta</option>
                  <option value="NGO">NGO</option>
                </select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Jenis Dokumen *
              </label>
              <select
                value={form.type}
                onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
                className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option>MoU</option>
                <option>MoA</option>
                <option>PKS</option>
                <option>LoI</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0A0A0A] mb-1.5">
                Tanggal Penandatanganan *
              </label>
              <input
                required
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full bg-[#F8F8F6] border border-[#E4E4E0] rounded px-3 py-2 text-sm text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              />
            </div>
          </div>

          <div>
            <DocInputSection docs={files} onChange={setFiles} />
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

// ===== LOGO GALLERY WALL (Architectural white tiles, zero AI slop) =====
function PartnerLogoGallery({ partners, isIntl, onSelectPartner }) {
  const withLogo = partners.filter((p) => Boolean(p.logo))
  if (withLogo.length === 0) return null

  return (
    <section aria-label="Galeri Logo Mitra" className="mb-6">
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h3 className="text-base font-bold text-[#0A0A0A]">
          Jejaring Mitra Terdaftar ({withLogo.length} Logo Resmi)
        </h3>
        <span className="text-xs text-[#52525B]">
          Klik logo untuk melihat naskah kerjasama
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {withLogo.map((partner) => {
          const name = isIntl ? partner.university : partner.institution
          const subtitle = isIntl
            ? `${partner.country} · ${partner.region}`
            : `${partner.category} · ${partner.city}`
          return (
            <button
              key={partner.id}
              type="button"
              onClick={() => onSelectPartner(partner)}
              className="bg-white border border-[#E4E4E0] hover:border-[#1D4ED8] rounded p-3.5 text-left transition-colors flex flex-col justify-between cursor-pointer"
            >
              <div className="h-16 w-full flex items-center justify-center mb-3 bg-white">
                <img
                  src={partner.logo}
                  alt={name}
                  loading="lazy"
                  className="max-h-14 max-w-full w-auto h-auto object-contain"
                />
              </div>
              <div className="pt-2.5 border-t border-[#E4E4E0]">
                <span className="text-xs font-semibold text-[#0A0A0A] leading-snug line-clamp-2 block">
                  {name}
                </span>
                <span className="text-[11px] text-[#52525B] block mt-0.5 truncate">
                  {subtitle}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

// ===== PARTNER TABLE & FILTER WORKSPACE (App Screen rules) =====
function PartnerTable({ type, data, onAdd, onViewDocs }) {
  const isIntl = type === 'international'
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('both') // 'both' | 'logos' | 'table'

  // International filter states: Region, Country, University
  const [selectedRegion, setSelectedRegion] = useState('all')
  const [selectedCountry, setSelectedCountry] = useState('all')
  const [selectedUniversity, setSelectedUniversity] = useState('all')

  // National filter states: Universitas, Lembaga Pemerintah, Swasta, NGO
  const [selectedCategory, setSelectedCategory] = useState('all')

  const availableRegions = Array.from(new Set(data.map(d => d.region).filter(Boolean))).sort()

  const availableCountries = Array.from(
    new Set(
      data
        .filter(d => selectedRegion === 'all' || d.region === selectedRegion)
        .map(d => d.country)
        .filter(Boolean)
    )
  ).sort()

  const availableUniversities = Array.from(
    new Set(
      data
        .filter(d =>
          (selectedRegion === 'all' || d.region === selectedRegion) &&
          (selectedCountry === 'all' || d.country === selectedCountry)
        )
        .map(d => d.university)
        .filter(Boolean)
    )
  ).sort()

  const resetFilters = () => {
    setSelectedRegion('all')
    setSelectedCountry('all')
    setSelectedUniversity('all')
    setSelectedCategory('all')
    setSearch('')
  }

  const hasActiveFilters = isIntl
    ? selectedRegion !== 'all' || selectedCountry !== 'all' || selectedUniversity !== 'all' || search !== ''
    : selectedCategory !== 'all' || search !== ''

  const filtered = data.filter(row => {
    const name = isIntl ? row.university : row.institution
    const loc = isIntl ? row.country : row.city
    const q = search.toLowerCase()
    const matchesSearch =
      !search ||
      name?.toLowerCase().includes(q) ||
      loc?.toLowerCase().includes(q) ||
      row.type?.toLowerCase().includes(q) ||
      (row.region && row.region.toLowerCase().includes(q)) ||
      (row.category && row.category.toLowerCase().includes(q))

    if (!matchesSearch) return false

    if (isIntl) {
      if (selectedRegion !== 'all' && row.region !== selectedRegion) return false
      if (selectedCountry !== 'all' && row.country !== selectedCountry) return false
      if (selectedUniversity !== 'all' && row.university !== selectedUniversity) return false
    } else {
      if (selectedCategory !== 'all' && row.category !== selectedCategory) return false
    }

    return true
  })

  return (
    <div>
      {/* SEARCH, VIEW SWITCHER & ADD ROW */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 mb-3">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#71717A]" />
          <input
            type="text"
            placeholder={isIntl ? 'Cari mitra, negara, atau region...' : 'Cari lembaga, kota, atau kategori...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#E4E4E0] rounded text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2">
          <div className="inline-flex bg-[#F0F0ED] p-1 rounded" role="group" aria-label="Mode tampilan">
            {[
              { id: 'both', label: 'Logo & Tabel' },
              { id: 'logos', label: 'Galeri Logo' },
              { id: 'table', label: 'Tabel Data' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  viewMode === mode.id
                    ? 'bg-white text-[#0A0A0A] border border-[#E4E4E0]'
                    : 'text-[#52525B] hover:text-[#0A0A0A]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <button
            onClick={onAdd}
            className="btn-primary text-xs py-2 px-4 whitespace-nowrap"
          >
            <Plus size={14} /> Tambah Data Mitra
          </button>
        </div>
      </div>

      {/* INTERNATIONAL FILTERS: Region, Country, University */}
      {isIntl && (
        <div className="bg-white border border-[#E4E4E0] rounded p-4 mb-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B] flex items-center gap-1.5">
              <Filter size={13} className="text-[#1D4ED8]" /> Filter kemitraan internasional
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#DC2626] hover:underline flex items-center gap-1"
              >
                <RotateCcw size={12} /> Reset Filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="intl-region" className="block text-xs font-semibold text-[#52525B] mb-1">
                Region
              </label>
              <select
                id="intl-region"
                value={selectedRegion}
                onChange={e => {
                  setSelectedRegion(e.target.value)
                  setSelectedCountry('all')
                  setSelectedUniversity('all')
                }}
                className="w-full text-xs bg-[#F8F8F6] border border-[#E4E4E0] rounded px-2.5 py-2 text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="all">Semua Region ({availableRegions.length})</option>
                {availableRegions.map(reg => (
                  <option key={reg} value={reg}>{reg}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="intl-country" className="block text-xs font-semibold text-[#52525B] mb-1">
                Country
              </label>
              <select
                id="intl-country"
                value={selectedCountry}
                onChange={e => {
                  setSelectedCountry(e.target.value)
                  setSelectedUniversity('all')
                }}
                className="w-full text-xs bg-[#F8F8F6] border border-[#E4E4E0] rounded px-2.5 py-2 text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="all">Semua Country ({availableCountries.length})</option>
                {availableCountries.map(cnt => (
                  <option key={cnt} value={cnt}>{cnt}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="intl-univ" className="block text-xs font-semibold text-[#52525B] mb-1">
                University / Institution
              </label>
              <select
                id="intl-univ"
                value={selectedUniversity}
                onChange={e => setSelectedUniversity(e.target.value)}
                className="w-full text-xs bg-[#F8F8F6] border border-[#E4E4E0] rounded px-2.5 py-2 text-[#0A0A0A] focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="all">Semua University ({availableUniversities.length})</option>
                {availableUniversities.map(univ => (
                  <option key={univ} value={univ}>{univ}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* NATIONAL FILTERS: Universitas, Lembaga Pemerintah, Swasta, NGO */}
      {!isIntl && (
        <div className="bg-white border border-[#E4E4E0] rounded p-4 mb-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#52525B] flex items-center gap-1.5">
              <Filter size={13} className="text-[#1D4ED8]" /> Filter kategori lembaga
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-[#DC2626] hover:underline flex items-center gap-1"
              >
                <RotateCcw size={12} /> Reset Filter
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'Semua Lembaga', count: data.length },
              { id: 'Universitas', label: 'Universitas', count: data.filter(d => d.category === 'Universitas').length },
              { id: 'Lembaga Pemerintah', label: 'Lembaga Pemerintah', count: data.filter(d => d.category === 'Lembaga Pemerintah').length },
              { id: 'Swasta', label: 'Swasta', count: data.filter(d => d.category === 'Swasta').length },
              { id: 'NGO', label: 'NGO', count: data.filter(d => d.category === 'NGO').length },
            ].map(cat => {
              const isActive = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs font-semibold px-3.5 py-2 rounded transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0F2460] text-white'
                      : 'bg-[#F8F8F6] border border-[#E4E4E0] text-[#0A0A0A] hover:bg-[#F0F0ED]'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* LOGO GALLERY */}
      {(viewMode === 'both' || viewMode === 'logos') && (
        <PartnerLogoGallery
          partners={filtered}
          isIntl={isIntl}
          onSelectPartner={onViewDocs}
        />
      )}

      {/* TABLE */}
      {(viewMode === 'both' || viewMode === 'table') && (
        <div className="bg-white border border-[#E4E4E0] rounded overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-[#F8F8F6] border-b border-[#E4E4E0] text-xs font-semibold text-[#52525B]">
                  <th className="px-4 py-3 w-10">No</th>
                  <th className="px-4 py-3">{isIntl ? 'Nama Universitas / Mitra' : 'Nama Lembaga'}</th>
                  <th className="px-4 py-3 hidden sm:table-cell">{isIntl ? 'Negara & Region' : 'Kategori & Wilayah'}</th>
                  <th className="px-4 py-3 hidden md:table-cell">Tanggal</th>
                  <th className="px-4 py-3">Berkas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E0]">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-[#71717A] text-sm">
                      Tidak ditemukan data kemitraan yang cocok dengan kriteria filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((row, i) => (
                    <tr key={row.id} className="hover:bg-[#F8F8F6] transition-colors">
                      <td className="px-4 py-3 text-[#52525B] text-xs tabular-nums">{i + 1}</td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-[#0A0A0A] block">{isIntl ? row.university : row.institution}</span>
                        {row.type && (
                          <span className="text-[11px] font-medium text-[#1D4ED8]">
                            Jenis: {row.type}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        {isIntl ? (
                          <div>
                            <span className="font-medium text-[#0A0A0A] block">{row.country}</span>
                            <span className="text-[11px] text-[#52525B] block">{row.region || '-'}</span>
                          </div>
                        ) : (
                          <div>
                            <span className="font-medium text-[#0A0A0A] block">{row.category || 'Lembaga'}</span>
                            <span className="text-[11px] text-[#52525B] block">{row.city}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[#52525B] text-xs hidden md:table-cell">
                        {row.date ? new Date(row.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'}
                      </td>
                      <td className="px-4 py-3">
                        {row.docs?.length > 0 ? (
                          <button
                            onClick={() => onViewDocs(row)}
                            className="inline-flex items-center gap-1.5 text-xs text-[#1D4ED8] font-semibold hover:underline cursor-pointer"
                          >
                            <Eye size={13} />
                            <span>Lihat Selengkapnya ({row.docs.length})</span>
                          </button>
                        ) : (
                          <span className="text-xs text-[#71717A]">Tidak ada berkas</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {filtered.length > 0 && (
            <div className="px-4 py-3 border-t border-[#E4E4E0] text-xs text-[#52525B] bg-[#F8F8F6] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span>
                Menampilkan {filtered.length} dari total {data.length} data kemitraan {isIntl ? 'internasional' : 'nasional'}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Tampilkan semua data ({data.length})
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ===== MAIN PAGE =====
export default function Partnership() {
  const location = useLocation()
  const routeTab = location.pathname.includes('/national') ? 'national' : 'international'
  const [activeTab, setActiveTab] = useState(routeTab)
  const [prevPath, setPrevPath] = useState(location.pathname)

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setActiveTab(location.pathname.includes('/national') ? 'national' : 'international')
  }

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
            <span className="text-xs font-semibold text-[#52525B]">
              Kategori kemitraan
            </span>
          </div>

          <nav className="p-2 space-y-1">
            {sidebarItems.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === key
                    ? 'bg-[#0F2460] text-white'
                    : 'text-[#0A0A0A] hover:bg-[#F8F8F6]'
                }`}
              >
                <Icon size={16} />
                <span className="flex-1 text-left">{label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-[#E4E4E0] space-y-3 bg-[#F8F8F6]">
            <p className="text-xs font-semibold text-[#52525B]">
              Statistik berjalan
            </p>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#52525B]">
                <span>Total kerjasama</span>
                <span className="font-bold text-[#0A0A0A] tabular-nums">{data.length}</span>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <span>Mitra dengan logo</span>
                <span className="font-bold text-[#1D4ED8] tabular-nums">{data.filter(d => Boolean(d.logo)).length}</span>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <span>Status aktif</span>
                <span className="font-bold text-[#166534] tabular-nums">{data.filter(d => d.status === 'Active').length}</span>
              </div>
              <div className="flex justify-between text-[#52525B]">
                <span>Kedaluwarsa</span>
                <span className="font-bold text-[#991B1B] tabular-nums">{data.filter(d => d.status === 'Expired').length}</span>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CRUD CONTENT */}
        <main className="flex-1 min-w-0 p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#0A0A0A]">
              {activeTab === 'international' ? 'Daftar Kemitraan Internasional' : 'Daftar Kemitraan Nasional'}
            </h2>
            <p className="text-sm text-[#52525B] mt-1">
              {activeTab === 'international'
                ? 'Arsip naskah kerjasama universitas, lembaga riset, dan institusi luar negeri.'
                : 'Arsip naskah kerjasama perguruan tinggi, kementerian, pemerintah daerah, industri, dan NGO dalam negeri.'}
            </p>
          </div>

          <PartnerTable
            key={activeTab}
            type={activeTab}
            data={data}
            onAdd={() => setModal({ mode: 'add', data: null })}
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
            <h3 className="font-bold text-[#0A0A0A] text-base mb-2">Hapus Data Kemitraan?</h3>
            <p className="text-sm text-[#52525B] leading-relaxed mb-6">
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
          partner={docsModal}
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
