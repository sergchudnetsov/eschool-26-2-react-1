export default function DeliveryOptions({ delivery, onChange }) {
  return <fieldset><legend>Получение</legend><label>Способ<select value={delivery.method}
    onChange={e => onChange({ method: e.target.value })}><option value="pickup">Самовывоз</option>
    <option value="courier">Курьер</option></select></label>
    {delivery.method === 'courier' ? <><label>Адрес<input value={delivery.address}
      onChange={e => onChange({ address: e.target.value })} /></label>
      <label><input type="checkbox" checked={delivery.giftWrap}
        onChange={e => onChange({ giftWrap: e.target.checked })} /> Подарочная упаковка (+100 ₽)</label></>
      : <label>Пункт выдачи<select value={delivery.point} onChange={e => onChange({ point: e.target.value })}>
        {['Центр', 'Вокзал', 'Университет'].map(point => <option key={point}>{point}</option>)}</select></label>}
  </fieldset>
}
