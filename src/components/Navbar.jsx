import React from 'react';
import { CiPercent } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { setSearch } from '../Redux/Slices/SearchSlice';
import { useDispatch } from 'react-redux';

function Navbar() {
  const dispatch=useDispatch();
  return (
    <nav className="navbar navbar-expand-lg navbar-light shadow">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          <img src='logo (2).png' alt='logo' style={{ width: '100px' }} />
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* LEFT NAV LINKS */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/aboutus">AboutUs</Link>
            </li>
              <li className="nav-item">
              <Link className="nav-link" to="/menu">Menu</Link>
            </li>
            {
              /*
            <li className="nav-item dropdown">
              <Link className="nav-link dropdown-toggle" to="/menu" id="navbarDropdown" role="button" data-bs-toggle="dropdown"
                aria-expanded="false">
              */
            }
           
                {/* <CiPercent style={{ color: 'orange', fontSize: '25px' }} />  */}
                {/* Menu
              </Link>
              <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                <li><a className="dropdown-item" href="#">lunch</a></li>
                <li><a className="dropdown-item" href="#">Breakfast</a></li>
                <li><a className="dropdown-item" href="#">snacks</a></li>
              </ul>
            </li>
             */}
          </ul>

          {/* SEARCH BAR */}
          <form className="d-flex w-100 w-lg-50 my-2 my-lg-0">
          <input
  onChange={(e) => dispatch(setSearch(e.target.value))}
  className="form-control me-2"
  type="search"
  placeholder="Search"
  aria-label="Search"
/>

            <button 
            className="btn btn-outline-success" type="submit">Search</button>
          </form>

          {/* RIGHT NAV LINKS (LOGIN & CART) */}
          <ul className="navbar-nav d-flex flex-row ms-lg-4 mt-2 mt-lg-0">
            <li className="nav-item me-3 border-end pe-3">
              <Link className="nav-link d-flex align-items-center" to="/login">
                <FaUser style={{ color: 'orange', marginRight: '5px' }} /> Login
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center" to="/contactus">
                {/* <FaCartShopping style={{ color: 'orange', marginRight: '5px' }} /> */} ContactUs
              </Link>
            </li>
          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
