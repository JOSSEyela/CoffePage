import StarIcon from '../assets/Star.svg?react'
import StarFillIcon from '../assets/Star_fill.svg?react'

function CoffeeCard({ coffee }) {
    return (
        <div className="card">
        <img src={coffee.image} alt={coffee.name} />

        {coffee.popular && <span className="badge">Popular</span>}

        <div className="card-body">
            <h3>{coffee.name}</h3>
            <span className="price">{coffee.price}</span>
        </div>

        <div className="card-footer">
            {coffee.rating ? (
            <span className="rating">
                <StarFillIcon className="star" />
                {coffee.rating} ({coffee.votes})</span>
            ) : (
            <span className="rating">
                <StarIcon className="star" />
                No ratings</span>
            )}

            {!coffee.available && <span className="sold">Sold out</span>}
        </div>
        </div>
    )
}

export default CoffeeCard