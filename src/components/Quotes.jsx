import { useState, useEffect } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuote() {
      setStatus('loading');
      setError('');
      let url = '/api/randomquotes';

      if (requestId === 0 && !category) {
        url = '/api/quoteoftheday';
      } else if (category) {
        url = `/api/randomquotes?categories=${category}`;
      }

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error('Не удалось найти цитату по этой категории');
        }

        setQuote(data[0]);
        setStatus('success');
      } catch (err) {

        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить цитату');
        setStatus('error');
      }
    }

    loadQuote();

    return () => {
      controller.abort();
    };
  }, [category, requestId]);

  function handleRandomClick() {
    setCategory('');
    setRequestId((id) => id + 1);
  }

  function handleCategoryChange(newCategory) {
    setCategory(newCategory);
    setRequestId((id) => id + 1);
  }

  function handleRetry() {
    setRequestId((id) => id + 1);
  }

  return (
    <section style={{ marginTop: '40px' }}>
      <h2>Цитаты</h2>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <button type="button" onClick={handleRandomClick}>
          Получить случайную цитату
        </button>

        <CategorySelect value={category} onChange={handleCategoryChange} />
      </div>

      {status === 'loading' && <p>Загрузка...</p>}

      {status === 'error' && (
        <div style={{ marginTop: '12px', color: '#dc2626' }}>
          <p>Ошибка: {error}</p>
          <button type="button" onClick={handleRetry}>
            Повторить
          </button>
        </div>
      )}

      {status === 'success' && <QuoteCard quote={quote} />}
    </section>
  );
}

export default Quotes;