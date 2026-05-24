import { TrendingUp } from 'lucide-react'

export default function Header({ rates, ratesLoading }) {
  return (
    <header className="bg-emerald-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-xl">
            <TrendingUp size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">Kasirin</h1>
            <p className="text-emerald-300 text-xs mt-0.5">Pembukuan Pribadi</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          {ratesLoading ? (
            <span className="text-emerald-300 text-xs animate-pulse">Memuat kurs...</span>
          ) : rates ? (
            <div className="flex items-center gap-3 bg-emerald-700/50 px-3 py-2 rounded-xl">
              <span className="text-emerald-300 text-xs font-medium">Kurs Live</span>
              {Object.entries(rates).slice(0, 3).map(([cur, rate]) => (
                <span key={cur} className="text-xs font-mono">
                  <span className="text-emerald-400">{cur}</span>
                  <span className="text-white ml-1">
                    {parseInt(rate).toLocaleString('id-ID')}
                  </span>
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
