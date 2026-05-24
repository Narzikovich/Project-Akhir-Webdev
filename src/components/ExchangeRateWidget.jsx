import { RefreshCw, TrendingUp } from 'lucide-react'

const FLAG = { USD: '🇺🇸', EUR: '🇪🇺', SGD: '🇸🇬', JPY: '🇯🇵', MYR: '🇲🇾' }

export default function ExchangeRateWidget({ rates, loading, error, lastUpdated }) {
  return (
    <div className="bg-white rounded-2xl border border-emerald-100 shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp size={16} className="text-emerald-600" />
          <h3 className="font-semibold text-gray-800 text-sm">Kurs Mata Uang</h3>
        </div>
        <div className="flex items-center gap-1.5">
          {loading && <RefreshCw size={12} className="text-emerald-500 animate-spin" />}
          <span className="text-xs text-gray-400 bg-emerald-50 px-2 py-0.5 rounded-full">Live API</span>
        </div>
      </div>

      {error && (
        <p className="text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg mb-3">
          ⚠️ {error} — menampilkan kurs perkiraan
        </p>
      )}

      {loading ? (
        <div className="space-y-2">
          {[1,2,3].map(i => (
            <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : rates ? (
        <div className="space-y-2">
          {Object.entries(rates).map(([currency, rate]) => (
            <div key={currency} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
              <div className="flex items-center gap-2">
                <span className="text-base">{FLAG[currency]}</span>
                <span className="text-sm font-semibold text-gray-700">{currency}</span>
              </div>
              <div className="text-right">
                <p className="text-sm font-mono font-bold text-gray-800">
                  Rp {parseInt(rate).toLocaleString('id-ID')}
                </p>
                <p className="text-xs text-gray-400">per 1 {currency}</p>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {lastUpdated && (
        <p className="text-xs text-gray-400 text-center mt-3">
          Diperbarui: {lastUpdated.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
        </p>
      )}

      <p className="text-xs text-gray-300 text-center mt-1">
        Sumber: open.er-api.com
      </p>
    </div>
  )
}
