import { useState, useRef } from "react";
import { initialCards } from "../data/cards";
import CardList from "./CardList";

function CardsUncontrolled() {
    
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredCards = initialCards.filter((card) => {
    const inTitle = card.title.toLowerCase().includes(normalizedQuery);
    const inDescription = card.description.toLowerCase().includes(normalizedQuery);
    return inTitle || inDescription;
  });

  function handleClear() {
    setQuery('');
    inputRef.current.value = '';
    inputRef.current.focus();
  }

  return (
    <section style={{ marginTop: '40px' }}>
      <h2>Карточки с фильтром (неконтролируемый)</h2>

      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          ref={inputRef} 
          type="text"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по карточкам..."
        />
        <button type="button" onClick={handleClear}>
          Очистить
        </button>
      </div>

      <CardList cards={filteredCards} />
    </section>
  );
}

export default CardsUncontrolled;