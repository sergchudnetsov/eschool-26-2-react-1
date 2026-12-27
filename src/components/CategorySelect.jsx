const categories = { wisdom: 'Мудрость', life: 'Жизнь', love: 'Любовь', humor: 'Юмор', art: 'Искусство', courage: 'Смелость' }
export default function CategorySelect({ value, onChange }) {
  return <label>Категория<select value={value} onChange={e => onChange(e.target.value)}>
    <option value="">Любая</option>{Object.entries(categories).map(([id, label]) =>
      <option key={id} value={id}>{label}</option>)}</select></label>
}
