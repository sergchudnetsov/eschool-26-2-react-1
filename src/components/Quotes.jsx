import { useEffect, useState } from 'react'
import CategorySelect from './CategorySelect'
import QuoteCard from './QuoteCard'

export default function Quotes() {
  const [quote, setQuote] = useState(null)
  const [status, setStatus] = useState('loading')
  const [category, setCategory] = useState('')
  const [requestId, setRequestId] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      setStatus('loading')
      try {
        const path = requestId === 0 ? 'quoteoftheday' : 'randomquotes'
        const search = category ? '?categories=' + encodeURIComponent(category) : ''
        const response = await fetch('/api/' + path + search, { signal: controller.signal })
        if (!response.ok) throw new Error('HTTP ' + response.status)
        const [item] = await response.json()
        if (!item?.quote) throw new Error('Пустой ответ')
        if (!controller.signal.aborted) {
          setQuote(item)
          setStatus('ready')
        }
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }
    load()
    return () => controller.abort()
  }, [category, requestId])
  function request(value) {
    setCategory(value)
    setRequestId(n => n + 1)
  }
  return <section><h2>Цитаты</h2><CategorySelect value={category} onChange={request} />
    <button onClick={() => request('')}>Получить случайную цитату</button>
    <div aria-live="polite">{status === 'loading' && <p>Загрузка…</p>}
      {status === 'error' && <p>Не удалось загрузить цитату. Проверьте подключение и ключ API.</p>}
      {status === 'ready' && <QuoteCard quote={quote} />}</div></section>
}
