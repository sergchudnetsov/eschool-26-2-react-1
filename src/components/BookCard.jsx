export default function BookCard({ book, onChange }) {
  const { title, author, qty, price, type, cover } = book
  return <article className="book"><h3>{title}</h3><p>{author}</p><strong>{price} ₽</strong>
    <label>Формат<select value={type} onChange={e => onChange({ type: e.target.value })}>
      <option value="paper">Бумажная</option><option value="ebook">Электронная</option></select></label>
    {type === 'paper' && <label>Обложка<select value={cover} onChange={e => onChange({ cover: e.target.value })}>
      <option value="soft">Мягкая</option><option value="hard">Твёрдая (+200 ₽)</option></select></label>}
    <div className="row quantity"><button type="button" aria-label={'Убрать экземпляр: ' + title}
      disabled={!qty} onClick={() => onChange({ qty: qty - 1 })}>−</button>
      <output>{qty}</output><button type="button" aria-label={'Добавить экземпляр: ' + title}
      onClick={() => onChange({ qty: qty + 1 })}>+</button></div></article>
}
