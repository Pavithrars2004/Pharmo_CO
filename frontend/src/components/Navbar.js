import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        Pharmo<span>Co</span>
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Products</li>
        <li>Research</li>
        <li>About</li>
        <li className="nav-btn">Contact</li>
      </ul>
    </nav>
  );
}
