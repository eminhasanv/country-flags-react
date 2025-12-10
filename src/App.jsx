import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Buttons from "./comp/button";
import CountryFlags from "./comp/CountrFlag";
import CountryPage from "./Pages/CountryPage";
import Navbar from "./comp/Navbar";
import { useState } from "react";
import { useEffect } from "react";
import Home from "./Pages/Home";

function App() {

  const [countries, setCountries] = useState([]);
  const [selectedButton, setSelectedButton] = useState("");

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,flags,region,population,languages,borders,maps,unMember,cca3"
    )
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const filteredCountries = selectedButton
    ? countries.filter((c) => c.region === selectedButton)
    : countries;

  return (
    <>
      <Navbar
        selectedButton={selectedButton}
        setSelectedButton={setSelectedButton}
      />

      <Router>
        <Routes>
          <Route path="/" element={<Home filteredCountries={filteredCountries} />} />
          <Route path="/country/:cca3" element={<CountryPage />} />
        </Routes>
      </Router>
    </>
  );
}
export default App;
