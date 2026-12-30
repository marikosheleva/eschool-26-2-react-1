import { useState } from "react";
import OrderSummary from "./OrderSummary";
import BookCard from "./BookCard";
import GiftSection from "./GiftSection";
import DeliveryOptions from "./DeliveryOptions";

const initialBooks = [
  { id: 1, title: 'Дюна', author: 'Фрэнк Герберт', price: 900, qty: 0, type: 'paper', cover: 'soft' },
  { id: 2, title: 'Мастер и Маргарита', author: 'Михаил Булгаков', price: 400, qty: 0, type: 'ebook' },
  { id: 3, title: 'Атомные привычки', author: 'Джеймс Клир', price: 650, qty: 0, type: 'paper', cover: 'soft' },
];

const pickupPoints = [
  'ул. Ленина, д. 10',
  'пр. Мира, д. 25',
  'ул. Пушкина, д. 7',
];

function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState('pickup');
  const [address, setAddress] = useState('');
  const [giftWrap, setGiftWrap] = useState(false);
  const [point, setPoint] = useState(pickupPoints[0]);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);


function handleBookChange(id, patch) {
  setBooks((prevBooks) =>
    prevBooks.map((book) =>
      book.id === id ? { ...book, ...patch } : book
    )
  );
  setSent(false);
}

function handleSubmit(e) {
  e.preventDefault();
  setSent(true);
}

function handleReset() {
  setBooks(initialBooks);
  setDelivery('pickup');
  setAddress('');
  setGiftWrap(false);
  setPoint(pickupPoints[0]);
  setIsGift(false);
  setGiftNote('');
  setSent(false);
}

const booksCount = books.reduce((sum, book) => sum + book.qty, 0);

const booksTotal = books.reduce((sum, book) => {
  const coverExtra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
  return sum + book.qty * (book.price + coverExtra);
}, 0);

const wrapExtra = delivery === 'courier' && giftWrap ? 100 : 0;
const total = booksTotal + wrapExtra;

const order = {
  books: books.filter((book) => book.qty > 0),
  delivery:
  delivery === 'courier'
      ? { type: 'courier', address, giftWrap }
      : { type: 'pickup', point },
  gift: isGift ? { isGift: true, giftNote } : { isGift: false },
  booksCount,
  total,
};

return (
  <section style={{ marginTop: '40px' }}>
    <h2>Заказ книг</h2>

    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', gap: '16px' }}>
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onChange={(patch) => handleBookChange(book.id, patch)}
          />
        ))}
      </div>

      <DeliveryOptions
        delivery={delivery}
        address={address}
        giftWrap={giftWrap}
        point={point}
        points={pickupPoints}
        onDeliveryChange={(val) => { setDelivery(val); setSent(false); }}
        onAddressChange={(val) => { setAddress(val); setSent(false); }}
        onGiftWrapChange={(val) => { setGiftWrap(val); setSent(false); }}
        onPointChange={(val) => { setPoint(val); setSent(false); }}
      />

      <GiftSection
        isGift={isGift}
        giftNote={giftNote}
        onIsGiftChange={(val) => { setIsGift(val); setSent(false); }}
        onGiftNoteChange={(val) => { setGiftNote(val); setSent(false); }}
      />

      <OrderSummary booksCount={booksCount} total={total} />

      <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
        <button type="submit" disabled={booksCount === 0}>
          Оформить заказ
        </button>
        <button type="button" onClick={handleReset}>
          Сбросить
        </button>
      </div>
    </form>

    {sent && <pre>{JSON.stringify(order, null, 2)}</pre>}
  </section>
)
}

export default BookOrder;