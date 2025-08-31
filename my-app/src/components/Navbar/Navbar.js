import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Optimalbst/Bst.css'
import '../Sorting/Algo.css'
import '../Home/Home.css'

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => (location.pathname === path ? 'active' : '');

  return (
    <div>
      <nav className="navbar">
        <div id="navbar-brand">
          <h3 id="heading1">SortSync</h3>
        </div>
        <div className="nav-buttons">
          <Link id="home" className={isActive('/')} to="/">
            <span id="htmltxt">Home</span>
          </Link>
          <Link id="algo" className={isActive('/algorithms')} to="/algorithms">
            <span id="htmltxt">Algorithms</span>
          </Link>
          <Link id="bst" className={isActive('/bst')} to="/bst">
            <span id="htmltxt">Optimal BST</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}