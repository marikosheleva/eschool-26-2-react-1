function OrderSummary ({booksCount, total}){
    return (
    <div style={{
        marginTop: '16px',
        padding: '12px',
        border: '1px solid #ccc'
    }}>
        <p>Выбрано книг: <strong>{booksCount}</strong> шт.</p>
        <p>Итого: <strong>{total} ₽</strong></p>
    </div>
    )
};

export default OrderSummary;