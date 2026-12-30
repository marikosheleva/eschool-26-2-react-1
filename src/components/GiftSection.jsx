function GiftSection({ isGift, giftNote, onIsGiftChange, onGiftNoteChange }) {
  return (
    <div style={{ marginTop: '16px' }}>
      <label>
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => onIsGiftChange(e.target.checked)}
        />
        Это подарок
      </label>

      {isGift && (
        <div style={{ marginTop: '8px' }}>
          <input
            type="text"
            value={giftNote}
            onChange={(e) => onGiftNoteChange(e.target.value)}
            placeholder="Подпись на открытке"
          />
        </div>
      )}
    </div>
  );
}

export default GiftSection;