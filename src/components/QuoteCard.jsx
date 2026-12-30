function QuoteCard({ quote }) {
    if (!quote) {
        return null;
     }

    return (
        <blockquote
            style={{
                margin: '16px 0',
                padding: '16px',
                borderLeft: '4px solid #64748b',
                backgroundColor: '#f8fafc',
            }}>
            <p style={{ fontSize: '18px', margin: '0 0 8px 0' }}>
                «{quote.quote}»
            </p>
            <footer style={{ color: '#475569', fontStyle: 'italic' }}>
                — {quote.author}
            </footer>
        </blockquote>
    );
}

export default QuoteCard;