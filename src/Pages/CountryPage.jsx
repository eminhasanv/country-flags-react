import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "../CountryPage.css";
import { FaMapMarkedAlt } from "react-icons/fa";
import Navbar from "../comp/Navbar";


function CountryPage() {
  const navigate = useNavigate ()
  const { cca3 } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${cca3}`)
      .then((res) => res.json())
      .then((data) => setCountry(data[0]));
  }, [cca3]);

  if (!country)
    return (
      <div className="loading">
        <p>Loading...</p>
      </div>
    );

  return (
    <div>
        {/* <Navbar  /> */}
        <div className="country-page">
      <div className="country-flag">
        <img src={country.flags.svg} alt={country.name.common} />
      </div>
      <div className="country-info">
        <h1>{country.name.common}</h1>
        <p>
          <strong>Capital:</strong> {country.capital}
        </p>
        <p>
          <strong>Region:</strong> {country.region}
        </p>
        <p>
          <strong>Population:</strong> {country.population.toLocaleString()}
        </p>
        <p className={`un-member ${country.unMember ? "yes" : "no"}`}>
          {country.unMember ? "BMT-yə üzv dövlətdir." : "BMT-yə üzv deyil."}
        </p>
        <p>
          <strong>Languages:</strong>{" "}
          {country.languages && Object.values(country.languages).join(", ")}
        </p>
        <h2>Borders</h2>
        {!country.borders || country.borders.length === 0 ? (
          <span> Sərhəd ölkəsi yoxdur</span>
        ) : (
          country.borders.map((code) => (
            <a key={code} onClick={() => navigate(`/country/${code}`)}>
              {" "}
              {code}
            </a>
          ))
        )}{" "}
        <a href={country.maps.googleMaps} target="_blank" rel="noreferrer">
          <FaMapMarkedAlt />
        </a>
      </div>
    </div>
    </div>
    
  );
}

export default CountryPage;
