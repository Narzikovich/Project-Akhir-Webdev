import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, ResponsiveContainer, Cell, PieChart, Pie
} from 'recharts'
import { formatShort, CATEGORY_COLORS } from '../utils/format'

const TooltipContent = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-emerald-100 rounded-xl p-3 shadow-lg text-sm">
      <p className="font-semibold text-gray-700 mb-2">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="font-mono text-xs">
          {p.name}: {formatShort(Math.abs(p.value))}
        </p>
      ))}
    </div>
  )
}

export function BarChartView({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} barGap={2} barCategoryGap="25%">
        <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => formatShort(v).replace('Rp ', '')} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={40} />
        <Tooltip content={<TooltipContent />} />
        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Bar dataKey="income" name="Pendapatan" fill="#059669" radius={[4, 4, 0, 0]} />
        <Bar dataKey="expense" name="Pengeluaran" fill="#f87171" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export function LineChartView({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => formatShort(v).replace('Rp ', '')} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={40} />
        <Tooltip content={<TooltipContent />} />
        <Legend wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />
        <Line type="monotone" dataKey="income" name="Pendapatan" stroke="#059669" strokeWidth={2.5} dot={{ r: 4, fill: '#059669' }} />
        <Line type="monotone" dataKey="expense" name="Pengeluaran" stroke="#f87171" strokeWidth={2.5} dot={{ r: 4, fill: '#f87171' }} />
        <Line type="monotone" dataKey="balance" name="Saldo" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 3" dot={false} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export function CategoryPieChart({ data }) {
  if (!data?.length) return (
    <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
      Belum ada data pengeluaran
    </div>
  )
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <ResponsiveContainer width={160} height={160}>
        <PieChart>
          <Pie data={data} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={2}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#6b7280'} />
            ))}
          </Pie>
          <Tooltip content={<TooltipContent />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-col gap-1.5 flex-1 min-w-0">
        {data.slice(0, 6).map(item => {
          const total = data.reduce((s, d) => s + d.value, 0)
          const pct = Math.round((item.value / total) * 100)
          return (
            <div key={item.name} className="flex items-center gap-2 text-xs">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: CATEGORY_COLORS[item.name] || '#6b7280' }} />
              <span className="text-gray-600 truncate flex-1">{item.name}</span>
              <span className="text-gray-400 font-mono">{pct}%</span>
              <span className="text-gray-700 font-mono font-medium">{formatShort(item.value)}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
