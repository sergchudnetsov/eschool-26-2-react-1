import { useState } from 'react'
import BookCard from './BookCard'
import DeliveryOptions from './DeliveryOptions'
import GiftSection from './GiftSection'
import OrderSummary from './OrderSummary'

const initialBooks = [
  { id: 1, title: 'Вино из одуванчиков', author: 'Рэй Брэдбери', price: 520, type: 'paper' },
  { id: 2, title: 'Маленький принц', author: 'Антуан де Сент-Экзюпери', price: 340, type: 'ebook' },
  { id: 3, title: 'Пикник на обочине', author: 'Аркадий и Борис Стругацкие', price: 610, type: 'paper' },
].map(book => ({ ...book, qty: 0, cover: 'soft' }))
const initialDelivery = { method: 'pickup', point: 'Центр', address: '', giftWrap: false }
const initialGift = { isGift: false, giftNote: '' }

export default function BookOrder() {
  const [books, setBooks] = useState(initialBooks)
  const [delivery, setDelivery] = useState(initialDelivery)
  const [gift, setGift] = useState(initialGift)
  const [sent, setSent] = useState(false)
  const chosen = books.filter(book => book.qty > 0)
  const booksCount = chosen.reduce((sum, book) => sum + book.qty, 0)
  const courier = delivery.method === 'courier'
  const total = chosen.reduce((sum, book) => sum + book.qty * (book.price +
    (book.type === 'paper' && book.cover === 'hard' ? 200 : 0)), courier && delivery.giftWrap ? 100 : 0)
  function updateBook(id, patch) {
    setSent(false)
    setBooks(items => items.map(book => book.id === id ? { ...book, ...patch } : book))
  }
  function reset() {
    setBooks(initialBooks)
    setDelivery(initialDelivery)
    setGift(initialGift)
    setSent(false)
  }
  return <section><h2>Заказ книг</h2><form onSubmit={e => { e.preventDefault(); setSent(booksCount > 0) }}>
    <div className="books">{books.map(book => <BookCard key={book.id} book={book}
      onChange={patch => updateBook(book.id, patch)} />)}</div>
    <div className="pair"><DeliveryOptions delivery={delivery} onChange={patch => {
      setDelivery(current => ({ ...current, ...patch })); setSent(false)
    }} /><GiftSection {...gift} onChange={patch => {
      setGift(current => ({ ...current, ...patch })); setSent(false)
    }} /></div>
    <OrderSummary booksCount={booksCount} total={total} /><div className="row">
      <button className="primary" disabled={!booksCount}>Оформить заказ</button>
      <button type="button" onClick={reset}>Сбросить</button></div></form>
    {sent && <div role="status"><h3>Заказ оформлен</h3><ul>{chosen.map(book =>
      <li key={book.id}>{book.title} · {book.type === 'ebook' ? 'электронная' :
        book.cover === 'hard' ? 'твёрдая обложка' : 'мягкая обложка'} · {book.qty} шт.</li>)}</ul>
      <p>{courier ? 'Курьер: ' + delivery.address : 'Самовывоз: ' + delivery.point}</p>
      {courier && delivery.giftWrap && <p>Подарочная упаковка</p>}
      {gift.isGift && <p>Подарок · {gift.giftNote}</p>}</div>}
  </section>
}
