import { useState, useRef } from 'react'
import CardList from './CardList'
import { filterCards } from '../cards'

export default function CardsControlled() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  function clear() {
    setQuery('')
    inputRef.current.focus()
  }
  return <section><h2>Словарь читателя</h2><label>Контролируемый поиск
    <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} /></label>
    <button onClick={clear}>Очистить</button><CardList cards={filterCards(query)} /></section>
}
