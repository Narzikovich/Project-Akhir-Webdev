import { useState } from 'react'
import { Trash2, Edit2, Check, X, Search, ArrowUpCircle, ArrowDownCircle } from 'lucide-react'
import { formatRupiah, formatDate, CATEGORIES } from '../utils/format'
import TransactionForm from './TransactionForm'

export default function TransactionList({ transactions, onDelete, onEdit }) {
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [editId, setEditId] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const filtered = transactions.filter(tx => {
    const matchSearch =
      tx.description.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase())
    const matchType = filterType === 'all' || tx.type === filterType
    return matchSearch && matchType
  })

  const handleEdit = (id, updated) => {
    onEdit(id, updated)
    setEditId(null)
  }

  return (
    <div>
      {/* Filter bar */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-40">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            className="input-field pl-9"
            placeholder="Cari transaksi..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
          {['all', 'income', 'expense'].map(t => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === t ? 'bg-white text-gray-800 shadow' : 'text-gray-500'
              }`}
            >
              {t === 'all' ? 'Semua' : t === 'income' ? 'Masuk' : 'Keluar'}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <p className="text-2xl mb-2">📋</p>
          <p className="text-sm">Belum ada transaksi</p>
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
          {filtered.map(tx => (
            <div key={tx.id} className="animate-fade-in">
              {editId === tx.id ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
                  <TransactionForm
                    initial={tx}
                    onAdd={(updated) => handleEdit(tx.id, updated)}
                    onClose={() => setEditId(null)}
                  />
                </div>
              ) : (
                <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all hover:shadow-sm ${
                  tx.type === 'income'
                    ? 'bg-white border-emerald-100'
                    : 'bg-white border-red-50'
                }`}>
                  <div className={`flex-shrink-0 p-1.5 rounded-lg ${
                    tx.type === 'income' ? 'bg-emerald-50' : 'bg-red-50'
                  }`}>
                    {tx.type === 'income'
                      ? <ArrowUpCircle size={16} className="text-emerald-600" />
                      : <ArrowDownCircle size={16} className="text-red-500" />
                    }
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-gray-800 truncate">{tx.description}</p>
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full flex-shrink-0">
                        {tx.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{formatDate(tx.date)}</p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className={`font-mono font-bold text-sm ${
                      tx.type === 'income' ? 'text-emerald-600' : 'text-red-500'
                    }`}>
                      {tx.type === 'income' ? '+' : '-'}{formatRupiah(tx.amount)}
                    </p>
                  </div>

                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      onClick={() => setEditId(tx.id)}
                      className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={13} />
                    </button>
                    {deleteConfirm === tx.id ? (
                      <>
                        <button
                          onClick={() => { onDelete(tx.id); setDeleteConfirm(null) }}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Check size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteConfirm(null)}
                          className="p-1.5 text-gray-400 hover:bg-gray-50 rounded-lg transition-colors"
                        >
                          <X size={13} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirm(tx.id)}
                        className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {filtered.length > 0 && (
        <p className="text-xs text-gray-400 text-center mt-3">
          Menampilkan {filtered.length} transaksi
        </p>
      )}
    </div>
  )
}
