import { ArrowUpCircle, ArrowDownCircle, Wallet, TrendingUp } from 'lucide-react'
import { formatShort } from '../utils/format'

export default function StatCards({ monthly, annual, selectedMonth, convertFromIDR, rates }) {
  const current = selectedMonth === 0 ? annual : monthly
  const savingsRate = current.income > 0
    ? Math.round((current.balance / current.income) * 100)
    : 0

  const cards = [
    {
      label: selectedMonth === 0 ? 'Total Pendapatan Tahun Ini' : 'Pendapatan Bulan Ini',
      value: current.income,
      icon: ArrowUpCircle,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      label: selectedMonth === 0 ? 'Total Pengeluaran Tahun Ini' : 'Pengeluaran Bulan Ini',
      value: current.expense,
      icon: ArrowDownCircle,
      color: 'text-red-500',
      bg: 'bg-red-50',
      border: 'border-red-100',
    },
    {
      label: 'Saldo Bersih',
      value: current.balance,
      icon: Wallet,
      color: current.balance >= 0 ? 'text-blue-600' : 'text-red-600',
      bg: current.balance >= 0 ? 'bg-blue-50' : 'bg-red-50',
      border: current.balance >= 0 ? 'border-blue-100' : 'border-red-100',
    },
    {
      label: 'Tingkat Tabungan',
      value: null,
      display: `${Math.max(0, savingsRate)}%`,
      icon: TrendingUp,
      color: savingsRate >= 20 ? 'text-emerald-600' : savingsRate >= 0 ? 'text-amber-600' : 'text-red-500',
      bg: savingsRate >= 20 ? 'bg-emerald-50' : 'bg-amber-50',
      border: savingsRate >= 20 ? 'border-emerald-100' : 'border-amber-100',
      sub: savingsRate >= 20 ? 'Sangat baik!' : savingsRate >= 10 ? 'Cukup baik' : 'Perlu ditingkatkan',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div key={card.label} className={`stat-card border ${card.border} animate-fade-in`}>
            <div className={`inline-flex p-2 rounded-lg ${card.bg} mb-3`}>
              <Icon size={18} className={card.color} />
            </div>
            <p className="text-gray-500 text-xs mb-1 leading-tight">{card.label}</p>
            <p className={`text-xl font-bold font-mono ${card.color}`}>
              {card.display || formatShort(Math.abs(card.value))}
              {card.value !== null && card.value < 0 && <span className="text-sm ml-1">-</span>}
            </p>
            {card.sub && (
              <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
            )}
            {card.value !== null && rates && card.value > 0 && (
              <p className="text-xs text-gray-400 mt-1 font-mono">
                ≈ USD {parseFloat(convertFromIDR(card.value, 'USD')).toLocaleString('en', { maximumFractionDigits: 0 })}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
