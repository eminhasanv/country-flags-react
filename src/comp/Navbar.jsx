import "../navbar.css";
import Button from "./button";

function Navbar({ selectedButton, setSelectedButton }) {
  return (
    <nav className="navbar">
      <div className="navbar-right">
        <Button
          selectedButton={selectedButton}
          setSelectedButton={setSelectedButton}
        />
      </div>
    </nav>
  );
}

export default Navbar;
