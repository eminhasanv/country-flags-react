import "../button.css";
import { useEffect, useState } from "react";

function Button({ selectedButton, setSelectedButton }) {
  const [regions, setRegions] = useState([]);

  useEffect(() => {
    async function fetchRegions() {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=region"
        );
        const data = await res.json();

        const regionList = [...new Set(data
          .map((country) => country.region)
          .filter((r) => r && r.length > 0)
        )];

        setRegions(["All countries", ...regionList]);
      } catch (error) {
        console.error("Region fetch error:", error);
      }
    }

    fetchRegions();
  }, []);

  return (
    <div className="esas-buttons">
      {regions.map((r) => (
        <button
          key={r}
          onClick={() => setSelectedButton(r === "All countries" ? "" : r)}
          className={`continent-btn ${selectedButton === r ? "active" : ""}`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}

export default Button;
