import Card from "./Card";

function CardList ({cards}) {
    if (cards.length === 0) {
        return (
            <p>Ничего не найдено</p>
        )
    }
    return (
        <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px',
        marginTop: '16px',
      }}
    >
        {cards.map((card) =>
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          backgroundColor={card.backgroundColor}
        />
        )}
    </div>
    )
}

export default CardList