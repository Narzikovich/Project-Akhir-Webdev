export const CATEGORIES = {
  income: ['Gaji', 'Freelance', 'Investasi', 'Bisnis', 'Hadiah', 'Lainnya'],
  expense: ['Makanan', 'Transport', 'Tagihan', 'Hiburan', 'Kesehatan', 'Pendidikan', 'Belanja', 'Tabungan', 'Lainnya'],
}

export const CATEGORY_COLORS = {
  Gaji: '#059669',
  Freelance: '#0891b2',
  Investasi: '#7c3aed',
  Bisnis: '#d97706',
  Makanan: '#ef4444',
  Transport: '#f97316',
  Tagihan: '#8b5cf6',
  Hiburan: '#ec4899',
  Kesehatan: '#14b8a6',
  Pendidikan: '#3b82f6',
  Belanja: '#f59e0b',
  Tabungan: '#10b981',
  Hadiah: '#06b6d4',
  Lainnya: '#6b7280',
}

export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
]

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatShort(amount) {
  if (amount >= 1_000_000_000) return `Rp ${(amount / 1_000_000_000).toFixed(1)}M`
  if (amount >= 1_000_000) return `Rp ${(amount / 1_000_000).toFixed(1)}jt`
  if (amount >= 1_000) return `Rp ${(amount / 1_000).toFixed(0)}rb`
  return `Rp ${amount}`
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

export function exportToCSV(transactions) {
  const headers = ['Tanggal', 'Tipe', 'Kategori', 'Deskripsi', 'Jumlah']
  const rows = transactions.map(tx => [
    tx.date, tx.type === 'income' ? 'Pendapatan' : 'Pengeluaran',
    tx.category, tx.description, tx.amount
  ])
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `kasirin_export_${new Date().toISOString().slice(0,10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}
