import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import jcLogo from "../../assets/images/jc logo.avif";


const categories = [
  {
    name: "Sarees",
    items: ["Pattu Sarees", "Silk Sarees", "Cotton Sarees", "Georgette Sarees", "Chiffon Sarees"],
  },
  {
    name: "Blouse Collection",
    items: ["Designer Blouses", "Readymade Blouses", "Embroidered Blouses", "Custom Blouses"],
  },
  {
    name: "Dress & Lehenga",
    items: ["Anarkali Dresses", "Party Wear Dresses", "Bridal Lehengas", "Festive Lehengas"],
  },
  {
    name: "Special Collection",
    items: ["New Trending Collection", "Organza Collection", "Paithani Collection", "Gadwal Pattu Collection"],
  },
    {
    name: "Customization",
    items: ["Wedding Collection", "Festive Collection", "Designer Collection", "New Collection"],
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="main-navbar">
      <div className="navbar-container">

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`navbar-left ${menuOpen ? "show-menu" : ""}`}>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

<a href="/" className="brand-logo">
  <img src={jcLogo} alt="Jabita's Choice Logo" className="brand-image" />

  {/* <span className="brand-tagline">
    Ethnic Wear for Every Occasion
  </span> */}
</a>

        <div className={`navbar-right ${menuOpen ? "show-menu" : ""}`}>
          {categories.map((category) => (
            <div className="nav-dropdown" key={category.name}>
              <button className="nav-category">
                {category.name}
                <ChevronDown size={14} />
              </button>

              <div className="dropdown-menu-custom">
                {category.items.map((item) => (
                  <a href="/products" key={item}>
                    {item}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;