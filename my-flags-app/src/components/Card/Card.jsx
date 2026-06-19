import './Card.css'
import { Link } from 'react-router-dom'

function Card({ country }) {
    return (
        <Link to={`/country/${country.alpha3Code}`} className="card">
            <img src={country.flags.svg} alt={country.name} />
            <div className="card__content">
                <h3 className="card__name">{country.name}</h3>
                <p><span className="card__label">Population: </span>{country.population.toLocaleString('en-US')}</p>
                <p><span className="card__label">Region: </span> {country.region}</p>
                <p><span className="card__label">Capital: </span> {country.capital}</p>
            </div>
        </Link>
    )
}

export default Card