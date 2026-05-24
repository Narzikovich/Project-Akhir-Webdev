import { useState } from 'react'
import { Download, Plus, BarChart2, LineChart, PieChart, X, Calendar } from 'lucide-react'

import Header from './components/Header'
import StatCards from './components/StatCards'
import { BarChartView, LineChartView, CategoryPieChart } from './components/Charts'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import ExchangeRateWidget from './components/ExchangeRateWidget'

import { useTransactions } from './hooks/useTransactions'
import { useExchangeRate } from './hooks/useExchangeRate'
import { MONTHS, exportToCSV } from './utils/format'

export default function App() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    editTransaction,
    getMonthlySummary,
    getYearlyChartData,
    getCategoryBreakdown,
    getAnnualSummary,
    availableYears,
  } = useTransactions()

  const { rates, loading: ratesLoading, error: ratesError, lastUpdated, convertFromIDR } = useExchangeRate()

  const currentYear = new Date().getFullYear()
  const currentMonth = new Date().getMonth() + 1

  const [selectedYear, setSelectedYear] = useState(currentYear)
  const [selectedMonth, setSelectedMonth] = useState(currentMonth)
  const [chartType, setChartType] = useState('bar')
  const [showAddForm, setShowAddForm] = useState(false)

  const monthly = getMonthlySummary(selectedYear, selectedMonth)
  const annual = getAnnualSummary(selectedYear)
  const yearlyChart = getYearlyChartData(selectedYear)
  const categoryData = getCategoryBreakdown(selectedYear, selectedMonth)

  // Filtered transactions for current selection
  const filteredTransactions = transactions.filter(tx => {
    const d = new Date(tx.date)
    const matchYear = d.getFullYear() === selectedYear
    const matchMonth = selectedMonth === 0 || d.getMonth() + 1 === selectedMonth
    return matchYear && matchMonth
  })

  const yearsOptions = availableYears.length > 0 ? availableYears : [currentYear]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-50">
      <Header rates={rates} ratesLoading={ratesLoading} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-white border border-emerald-100 rounded-xl p-1 shadow-sm">
            <Calendar size={14} className="text-gray-400 ml-2" />
            <select
              className="bg-transparent text-sm font-medium text-gray-700 px-2 py-1.5 focus:outline-none"
              value={selectedYear}
              onChange={e => setSelectedYear(parseInt(e.target.value))}
            >
              {yearsOptions.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          <div className="flex gap-1 bg-white border border-emerald-100 rounded-xl p-1 shadow-sm overflow-x-auto">
            <button
              onClick={() => setSelectedMonth(0)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedMonth === 0 ? 'bg-emerald-600 text-white' : 'text-gray-500 hover:text-emerald-700'
              }`}
            >
              Semua
            </button>
            {MONTHS.map((m, i) => (
              <button
                key={m}
                onClick={() => setSelectedMonth(i + 1)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedMonth === i + 1 ? 'bg-emerald-600 text-white' : 'text-gray-500 hover:text-emerald-700'
                }`}
              >
                {m.slice(0, 3)}
              </button>
            ))}
          </div>

          <div className="ml-auto flex gap-2">
            <button
              onClick={() => exportToCSV(filteredTransactions)}
              className="btn-secondary"
            >
              <Download size={15} />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              <Plus size={15} />
              <span className="hidden sm:inline">Tambah</span>
            </button>
          </div>
        </div>

        {/* Add form modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-slide-up">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-gray-800">Tambah Transaksi</h2>
                <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              <TransactionForm
                onAdd={(tx) => { addTransaction(tx); setShowAddForm(false) }}
                onClose={() => setShowAddForm(false)}
              />
            </div>
          </div>
        )}

        {/* Stat cards */}
        <StatCards
          monthly={monthly}
          annual={annual}
          selectedMonth={selectedMonth}
          convertFromIDR={convertFromIDR}
          rates={rates}
        />

        {/* Charts + sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Chart area */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-emerald-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 text-sm">
                Arus Kas {selectedYear}
              </h3>
              <div className="flex gap-1 bg-gray-100 rounded-lg p-0.5">
                {[
                  { key: 'bar', Icon: BarChart2 },
                  { key: 'line', Icon: LineChart },
                ].map(({ key, Icon }) => (
                  <button
                    key={key}
                    onClick={() => setChartType(key)}
                    className={`p-1.5 rounded-md transition-all ${
                      chartType === key ? 'bg-white shadow text-emerald-700' : 'text-gray-400'
                    }`}
                  >
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            </div>
            {chartType === 'bar'
              ? <BarChartView data={yearlyChart} />
              : <LineChartView data={yearlyChart} />
            }
          </div>

          {/* Right sidebar */}
          <div className="space-y-4">
            {/* Pie chart */}
            <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-4">
                <PieChart size={15} className="text-emerald-600" />
                <h3 className="font-semibold text-gray-800 text-sm">
                  Pengeluaran per Kategori
                </h3>
              </div>
              <CategoryPieChart data={categoryData} />
            </div>

            {/* Exchange rate */}
            <ExchangeRateWidget
              rates={rates}
              loading={ratesLoading}
              error={ratesError}
              lastUpdated={lastUpdated}
            />
          </div>
        </div>

        {/* Transaction list */}
        <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-semibold text-gray-800 text-sm">
              Riwayat Transaksi
              <span className="ml-2 text-xs text-gray-400 font-normal">
                ({filteredTransactions.length} data)
              </span>
            </h3>
          </div>
          <TransactionList
            transactions={filteredTransactions}
            onDelete={deleteTransaction}
            onEdit={editTransaction}
          />
        </div>

      </main>

      <footer className="text-center py-6 text-xs text-gray-400">
        Kasirin — Pembukuan Pribadi · Data tersimpan di browser kamu
      </footer>
    </div>
  )
}
