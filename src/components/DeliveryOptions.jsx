function DeliveryOptions({
  delivery,
  address,
  giftWrap,
  point,
  points,
  onDeliveryChange,
  onAddressChange,
  onGiftWrapChange,
  onPointChange,
}) {
  return (
    <div style={{ marginTop: '16px' }}>
      <h3>Способ получения</h3>

      <div>
        <label>
          <input
            type="radio"
            name="delivery"
            checked={delivery === 'pickup'}
            onChange={() => onDeliveryChange('pickup')}
          />
          Самовывоз
        </label>

        <label style={{ marginLeft: '12px' }}>
          <input
            type="radio"
            name="delivery"
            checked={delivery === 'courier'}
            onChange={() => onDeliveryChange('courier')}
          />
          Курьер
        </label>
      </div>

      {delivery === 'courier' ? (
        <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '320px' }}>
          <input
            type="text"
            value={address}
            onChange={(e) => onAddressChange(e.target.value)}
            placeholder="Адрес доставки"
          />
          <label>
            <input
              type="checkbox"
              checked={giftWrap}
              onChange={(e) => onGiftWrapChange(e.target.checked)}
            />
            Подарочная упаковка (+100 ₽)
          </label>
        </div>
      ) : (
        <div style={{ marginTop: '8px' }}>
          <select value={point} onChange={(e) => onPointChange(e.target.value)}>
            {points.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default DeliveryOptions;