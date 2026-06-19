import './CountryDetail.css'
import { useParams, Link } from 'react-router-dom'
import countries from '../../../data.json'


function CountryDetail() {
    const { code } = useParams();
    const currentCountry = countries.find((country) => country.alpha3Code === code);
    if (!currentCountry) {
        return (
            <p>Country not found</p>
        )
    }
    return (
        <div className="container" >
            <Link to={`/`} className="back">
                <span aria-hidden="true">&larr;</span> Back
            </Link>
            <div className="about">
                <div className="about__flag">
                    <img src={currentCountry.flags.svg} alt={currentCountry.name} />
                </div>
                <div className="about__info">
                    <h2 className="about__country-title text-preset-1">{currentCountry.name}</h2>
                    <div className="about__details">
                        <div className="about__details-col">
                            <p><span>Native Name: </span>{currentCountry.nativeName}</p>
                            <p><span>Population: </span>{currentCountry.population.toLocaleString('en-US')}</p>
                            <p><span>Region: </span>{currentCountry.region}</p>
                            <p><span>Sub Region: </span>{currentCountry.subregion}</p>
                            <p><span>Capital: </span>{currentCountry.capital}</p>
                        </div>
                        <div className="about__details-col">
                            <p><span>Top Level Domain: </span>{currentCountry.topLevelDomain.join(', ')}</p>
                            <p><span>Currencies: </span>{currentCountry.currencies.map((c) => c.name).join(', ')}</p>
                            <p><span>Languages: </span>{currentCountry.languages.map((l) => l.name).join(', ')}</p>
                        </div>
                    </div>
                    <div className="about__borders">
                        <span>Border Countries:</span>
                        <div className="about__borders-list">
                            {currentCountry.borders?.slice(0, 3)?.map((border) => {
                                const borderCountry = countries.find((c) => c.alpha3Code === border)
                                if (!borderCountry) {
                                    return null
                                }
                                return (
                                    <Link
                                        key={border}
                                        to={`/country/${border}`}
                                        className='about__border-btn text-preset-5'
                                    >
                                        {borderCountry.name}
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}



export default CountryDetail