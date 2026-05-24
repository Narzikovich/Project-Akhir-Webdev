import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { CATEGORIES } from '../utils/format'

const today = new Date().toISOString().split('T')[0]

const empty = {
  type: 'expense',
  amount: '',
  category: 'Makanan',
  description: '',
  date: today,
  currency: 'IDR',
}

export default function TransactionForm({ onAdd, onClose, initial = null }) {
  const [form, setForm] = useState(initial ? {
    ...initial, amount: initial.amount.toString()
  } : empty)
  const [error, setError] = useState('')

  const set = (key, val) => {
    setForm(prev => {
      const next = { ...prev, [key]: val }
      if (key === 'type') next.category = CATEGORIES[val][0]
      return next
    })
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.amount || isNaN(form.amount) || parseFloat(form.amount) <= 0) {
      setError('Masukkan jumlah yang valid')
      return
    }
    if (!form.description.trim()) {
      setError('Deskripsi wajib diisi')
      return
    }
    onAdd({ ...form, amount: parseFloat(form.amount) })
    if (!initial) setForm(empty)
    setError('')
    if (onClose) onClose()
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      {/* Type toggle */}
      <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
        {['expense', 'income'].map(t => (
          <button
            key={t}
            type="button"
            onClick={() => set('type', t)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              form.type === t
                ? t === 'income'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'bg-red-500 text-white shadow'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'income' ? '+ Pendapatan' : '− Pengeluaran'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {/* Amount */}
        <div className="col-span-2 sm:col-span-1">
          <label className="text-xs text-gray-500 font-medium mb-1 block">Jumlah (Rp)</label>
          <input
            type="number"
            className="input-field"
            placeholder="contoh: 500000"
            value={form.amount}
            onChange={e => set('amount', e.target.value)}
            min="0"
          />
        </div>

        {/* Date */}
        <div className="col-span-2 sm:col-span-1">
          <label className="text-xs text-gray-500 font-medium mb-1 block">Tanggal</label>
          <input
            type="date"
            className="input-field"
            value={form.date}
            onChange={e => set('date', e.target.value)}
          />
        </div>

        {/* Category */}
        <div className="col-span-2 sm:col-span-1">
          <label className="text-xs text-gray-500 font-medium mb-1 block">Kategori</label>
          <select
            className="input-field"
            value={form.category}
            onChange={e => set('category', e.target.value)}
          >
            {CATEGORIES[form.type].map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Description */}
        <div className="col-span-2 sm:col-span-1">
          <label className="text-xs text-gray-500 font-medium mb-1 block">Deskripsi</label>
          <input
            type="text"
            className="input-field"
            placeholder="Deskripsi singkat..."
            value={form.description}
            onChange={e => set('description', e.target.value)}
            maxLength={80}
          />
        </div>
      </div>

      {error && (
        <p className="text-red-500 text-xs bg-red-50 px-3 py-2 rounded-lg">{error}</p>
      )}

      <div className="flex gap-2 pt-1">
        <button type="submit" className="btn-primary flex-1 justify-center">
          <Plus size={16} />
          {initial ? 'Simpan Perubahan' : 'Tambah Transaksi'}
        </button>
        {onClose && (
          <button type="button" onClick={onClose} className="btn-secondary px-3">
            <X size={16} />
          </button>
        )}
      </div>
    </form>
  )
}
