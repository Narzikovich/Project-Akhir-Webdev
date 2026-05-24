import { useState, useEffect } from 'react'

// Free API: exchangerate-api.com (no key needed for basic)
// Fallback to open.er-api.com
const API_URL = 'https://open.er-api.com/v6/latest/IDR'

export function useExchangeRate() {
  const [rates, setRates] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  useEffect(() => {
    const cached = localStorage.getItem('kasirin_rates')
    const cachedTime = localStorage.getItem('kasirin_rates_time')
    const ONE_HOUR = 3600000

    if (cached && cachedTime && Date.now() - parseInt(cachedTime) < ONE_HOUR) {
      setRates(JSON.parse(cached))
      setLastUpdated(new Date(parseInt(cachedTime)))
      setLoading(false)
      return
    }

    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        if (data.result === 'success') {
          const r = {
            USD: (1 / data.rates.USD).toFixed(0),
            EUR: (1 / data.rates.EUR).toFixed(0),
            SGD: (1 / data.rates.SGD).toFixed(0),
            JPY: (1 / data.rates.JPY).toFixed(2),
            MYR: (1 / data.rates.MYR).toFixed(0),
          }
          setRates(r)
          setLastUpdated(new Date())
          localStorage.setItem('kasirin_rates', JSON.stringify(r))
          localStorage.setItem('kasirin_rates_time', Date.now().toString())
        }
      })
      .catch(() => {
        setError('Gagal memuat kurs')
        // Fallback rates
        setRates({ USD: '16200', EUR: '17500', SGD: '11900', JPY: '107', MYR: '3450' })
      })
      .finally(() => setLoading(false))
  }, [])

  const convertFromIDR = (amountIDR, currency) => {
    if (!rates || !rates[currency]) return null
    return (amountIDR / parseFloat(rates[currency])).toFixed(2)
  }

  return { rates, loading, error, lastUpdated, convertFromIDR }
}
