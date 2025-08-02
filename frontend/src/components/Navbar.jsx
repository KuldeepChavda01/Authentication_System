import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/authContext";

const Navbar = () => {
  const authContext = useContext(AuthContext);
  const { isLoggedIn, logout } = authContext;
  return (
    <nav className="navbar">
      <h1 className="logo">Authentication</h1>
      <ul className="list">
        <li>
          <Link to="/" className="nav-item">
            Home
          </Link>
        </li>
        <li>
          <Link to="/about" className="nav-item">
            About
          </Link>
        </li>
        <li>
          <Link to="/signup" className="nav-item">
            Signup
          </Link>
        </li>
        <li>
          <Link to="/login" className="nav-item">
            Login
          </Link>
        </li>

        {isLoggedIn && (
          <li>
            <button
              onClick={() => {
                logout();
              }}
            >
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
