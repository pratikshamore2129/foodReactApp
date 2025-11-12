import React from 'react';
import { Container, Row, Col, Dropdown } from 'react-bootstrap';

const Footer = () => {
  return (
   <>
   <footer className="bg-light mt-5 border-top">
  <div className="container py-4">
    <div className="row align-items-center mb-4">
      <div className="col-md-6">
        <h4 className="fw-bold text-danger">Flavoro</h4>
      </div>
      <div className="col-md-6 text-md-end">
        <div className="dropdown d-inline me-2">
          <button className="btn btn-outline-secondary btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown">
            🌐 India
          </button>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">India</a></li>
            <li><a className="dropdown-item" href="#">USA</a></li>
            <li><a className="dropdown-item" href="#">UK</a></li>
          </ul>
        </div>
        <div className="dropdown d-inline">
          <button className="btn btn-outline-secondary btn-sm dropdown-toggle" type="button" data-bs-toggle="dropdown">
            🇬🇧 English
          </button>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">English</a></li>
            <li><a className="dropdown-item" href="#">Hindi</a></li>
            <li><a className="dropdown-item" href="#">Marathi</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="row mb-4">
      <div className="col-md-3 col-sm-6 mb-3">
        <h6 className="text-muted">About</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="text-decoration-none text-dark">Who We Are</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Blog</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Careers</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Report Fraud</a></li>
        </ul>
      </div>
      <div className="col-md-3 col-sm-6 mb-3">
        <h6 className="text-muted">Support</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="text-decoration-none text-dark">Help Center</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Contact Us</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Terms</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Privacy Policy</a></li>
        </ul>
      </div>
      <div className="col-md-3 col-sm-6 mb-3">
        <h6 className="text-muted">For Restaurants</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="text-decoration-none text-dark">Add Your Restaurant</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Business App</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Partners</a></li>
        </ul>
      </div>
      <div className="col-md-3 col-sm-6 mb-3">
        <h6 className="text-muted">Social</h6>
        <ul className="list-unstyled">
          <li><a href="#" className="text-decoration-none text-dark">Instagram</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Facebook</a></li>
          <li><a href="#" className="text-decoration-none text-dark">YouTube</a></li>
          <li><a href="#" className="text-decoration-none text-dark">Twitter</a></li>
        </ul>
      </div>
    </div>
    <hr />
    <p className="text-center text-muted mb-0">
      © 2025 Flavoro. All rights reserved.
    </p>
  </div>
</footer>


   </>
  );
};

export default Footer;
