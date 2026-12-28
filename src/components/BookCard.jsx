function BookCard({book, onChange}) {
    return (
        <div style={{
            border: '1px solid #ccc', 
            padding: '12px', 
            borderRadius: '8px'}}>
            <h4>{book.title}</h4>
            <p>{book.author} - {book.price} ₽</p>

            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px' }}>
                <button
                    type="button"
                    disabled={book.qty === 0}
                    onClick={() => onChange({ qty: Math.max(0, book.qty - 1) })}>
                    −
                </button>

                <span>{book.qty}</span>
                    <button
                        type="button"
                        onClick={() => onChange({ qty: book.qty + 1 })}>
                        +
                    </button>
            </div>

            <div style={{ marginTop: '8px' }}>
                <label>
                    <input
                        type="radio"
                        name={`type-${book.id}`}
                        checked={book.type === 'paper'}
                        onChange={() => onChange({ type: 'paper', cover: book.cover || 'soft' })}/>
                        Бумажная
                </label>

                <label style={{ marginLeft: '12px' }}>
                    <input
                        type="radio"
                        name={`type-${book.id}`}
                        checked={book.type === 'ebook'}
                        onChange={() => onChange({ type: 'ebook' })}/>
                        Электронная
                </label>
            </div>

            {book.type === 'paper' && (
                <div style={{ marginTop: '8px' }}>
                    <label>
                        <input
                            type="radio"
                            name={`cover-${book.id}`}
                            checked={book.cover === 'soft'}
                            onChange={() => onChange({ cover: 'soft' })}/>
                            Мягкая (+0 ₽)
                    </label>

                    <label style={{ marginLeft: '12px' }}>
                        <input
                            type="radio"
                            name={`cover-${book.id}`}
                            checked={book.cover === 'hard'}
                            onChange={() => onChange({ cover: 'hard' })}/>
                            Твёрдая (+200 ₽)
                   </label>
                </div>
            )}
        </div>
    );
}

export default BookCard