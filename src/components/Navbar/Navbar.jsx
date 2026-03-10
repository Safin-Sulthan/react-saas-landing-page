import "./Navbar.css"
import logo from "../../assets/logo.png"

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo-container">
        <img src={logo} alt="logo" className="logo-img" />
      </div>

      <ul className="nav-links">
        <li>Features</li>
        <li>Pricing</li>
        <li>Contact</li>
      </ul>

      <button className="nav-btn">
        Get Started
      </button>

    </nav>
  )
}

export default Navbar