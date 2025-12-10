import CountUp from "react-countup";
import "../card.css";

function Card({ country, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img src={country.flags.png} alt={country.name.common} />
      <h3>{country.name.common}</h3>
      <p>
        Population:{" "}
        <CountUp end={country.population} duration={2} separator="," />
      </p>
    </div>
  );
}

export default Card;
