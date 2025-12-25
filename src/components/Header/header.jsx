import { useState } from "react";
import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar-container">
      <div className="navbar">
        <h1 className="logo">JAVED NIHARI</h1>

        <ul className={open ? "nav-links open" : "nav-links"}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}

export default Header;
