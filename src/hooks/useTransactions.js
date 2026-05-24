import { useState, useEffect, useMemo } from 'react'

const STORAGE_KEY = 'kasirin_transactions'

const SAMPLE_DATA = [
  { id: '1', type: 'income', amount: 5000000, category: 'Gaji', description: 'Gaji bulan ini', date: '2025-05-01', currency: 'IDR' },
  { id: '2', type: 'expense', amount: 800000, category: 'Makanan', description: 'Belanja bulanan', date: '2025-05-03', currency: 'IDR' },
  { id: '3', type: 'expense', amount: 350000, category: 'Transport', description: 'Bensin + parkir', date: '2025-05-05', currency: 'IDR' },
  { id: '4', type: 'income', amount: 1200000, category: 'Freelance', description: 'Proyek desain logo', date: '2025-05-10', currency: 'IDR' },
  { id: '5', type: 'expense', amount: 500000, category: 'Tagihan', description: 'Listrik & air', date: '2025-05-12', currency: 'IDR' },
  { id: '6', type: 'expense', amount: 200000, category: 'Hiburan', description: 'Nonton bioskop', date: '2025-05-15', currency: 'IDR' },
  { id: '7', type: 'income', amount: 500000, category: 'Investasi', description: 'Dividen saham', date: '2025-05-20', currency: 'IDR' },
  { id: '8', type: 'expense', amount: 1200000, category: 'Kesehatan', description: 'Obat & dokter', date: '2025-04-05', currency: 'IDR' },
  { id: '9', type: 'income', amount: 5000000, category: 'Gaji', description: 'Gaji bulan April', date: '2025-04-01', currency: 'IDR' },
  { id: '10', type: 'expense', amount: 750000, category: 'Makanan', description: 'Belanja bulanan', date: '2025-04-08', currency: 'IDR' },
  { id: '11', type: 'income', amount: 800000, category: 'Freelance', description: 'Jasa fotografi', date: '2025-03-15', currency: 'IDR' },
  { id: '12', type: 'income', amount: 5000000, category: 'Gaji', description: 'Gaji bulan Maret', date: '2025-03-01', currency: 'IDR' },
  { id: '13', type: 'expense', amount: 400000, category: 'Transport', description: 'Servis motor', date: '2025-03-10', currency: 'IDR' },
  { id: '14', type: 'expense', amount: 300000, category: 'Pendidikan', description: 'Kursus online', date: '2025-03-20', currency: 'IDR' },
]

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : SAMPLE_DATA
    } catch {
      return SAMPLE_DATA
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
  }, [transactions])

  const addTransaction = (tx) => {
    const newTx = { ...tx, id: Date.now().toString() }
    setTransactions(prev => [newTx, ...prev])
  }

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id))
  }

  const editTransaction = (id, updated) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updated } : tx))
  }

  // Monthly summary
  const getMonthlySummary = (year, month) => {
    const filtered = transactions.filter(tx => {
      const d = new Date(tx.date)
      return d.getFullYear() === year && d.getMonth() + 1 === month
    })
    const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { income, expense, balance: income - expense, count: filtered.length }
  }

  // Yearly summary per month (for chart)
  const getYearlyChartData = (year) => {
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des']
    return months.map((name, idx) => {
      const s = getMonthlySummary(year, idx + 1)
      return { name, income: s.income, expense: s.expense, balance: s.balance }
    })
  }

  // Category breakdown
  const getCategoryBreakdown = (year, month) => {
    const filtered = transactions.filter(tx => {
      const d = new Date(tx.date)
      const matchYear = d.getFullYear() === year
      const matchMonth = month === 0 || d.getMonth() + 1 === month
      return matchYear && matchMonth
    })
    const byCategory = {}
    filtered.filter(t => t.type === 'expense').forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount
    })
    return Object.entries(byCategory).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
  }

  // Annual totals
  const getAnnualSummary = (year) => {
    const filtered = transactions.filter(tx => new Date(tx.date).getFullYear() === year)
    const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    return { income, expense, balance: income - expense }
  }

  const availableYears = useMemo(() => {
    const years = [...new Set(transactions.map(tx => new Date(tx.date).getFullYear()))]
    return years.sort((a, b) => b - a)
  }, [transactions])

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    editTransaction,
    getMonthlySummary,
    getYearlyChartData,
    getCategoryBreakdown,
    getAnnualSummary,
    availableYears,
  }
}
