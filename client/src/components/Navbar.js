import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          PERN Website
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/about" 
              className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}
            >
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/me" 
              className={`nav-link ${location.pathname === '/me' ? 'active' : ''}`}
            >
              Me
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/News" 
              className={`nav-link ${location.pathname === '/News' ? 'active' : ''}`}
            >
              News
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;