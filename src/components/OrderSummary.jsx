export default function OrderSummary({ booksCount, total }) {
  return <p className="summary">Экземпляров: {booksCount} · Итого: <strong>{total} ₽</strong></p>
}
