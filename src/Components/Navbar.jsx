import React, { useState } from "react";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cart = useSelector((store) => store);
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <nav className="navbar bg-white shadow-sm sticky-top">
      <div className="container-fluid px-3 px-lg-5">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <img
            src="https://www.boat-lifestyle.com/cdn/shop/files/boAt_logo_black_24889e30-925c-4185-a028-9fef497a8e44.svg?v=1732879339"
            alt="boAt Logo"
            width="85"
            height="32"
          />
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none d-lg-none"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>

        <div className={`navbar-collapse collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/cat" onClick={closeMenu}>BoatCommunity</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/personalisation" onClick={closeMenu}>boAt Personalisation</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/corporate-orders" onClick={closeMenu}>Corporate Orders</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-semibold" to="/gifting-store" onClick={closeMenu}>Gifting Store</Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2 pb-3 pb-lg-0">
            <Link to="/login" onClick={closeMenu} className="btn btn-dark rounded-pill px-3">Login</Link>
            <Link to="/cart" onClick={closeMenu} className="btn btn-light position-relative" aria-label="Shopping cart">
              <FaShoppingCart size={21} />
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {cart.length}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
