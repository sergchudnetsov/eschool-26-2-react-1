import { useState, useRef } from 'react'
import CardList from './CardList'
import { filterCards } from '../cards'

export default function CardsUncontrolled() {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  function clear() {
    setQuery('')
    inputRef.current.value = ''
    inputRef.current.focus()
  }
  return <section><h2>Словарь читателя</h2><label>Поиск через ref
    <input ref={inputRef} onChange={e => setQuery(e.target.value)} /></label>
    <button onClick={clear}>Очистить</button><CardList cards={filterCards(query)} /></section>
}
