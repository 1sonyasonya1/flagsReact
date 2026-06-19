import Card from "../Card/Card";
import "./Cards.css";

function Cards({ countries }) {
    return (
        <div className="cards">
            {
                countries.map((country) => (
                    <Card key={country.alpha3Code} country={country} />
                ))
            }
        </div>
    )
}

export default Cards;