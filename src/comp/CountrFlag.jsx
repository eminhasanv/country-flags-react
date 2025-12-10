import Card from "./card";
import { useNavigate } from "react-router-dom";


function CountryFlags({ countries, onCountryClick }) {
  
   const navigate = useNavigate();
    return (
    <div className="flags-container">
      {countries.map((c) => (
        <Card key={c.cca3} country={c} onClick={() => navigate(`/country/${c.cca3}`)} />
      ))}
    </div>
  );
}

export default CountryFlags;