import React from 'react'
import { FaCartArrowDown } from "react-icons/fa";
import './Navbar.css'
import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark">
  <div className="container">
          <a className="navbar-brand" href="#"><img src="/img/logo.svg" /></a>
          <Link className='text-white m-0 fw-bold fs-3 text-decoration-none' to="/">Products</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active fs-4 fw-bold " aria-current="page" to="/cart"><FaCartArrowDown className='me-2 fs-3'/>Cart</Link>
        </li>

      </ul>
    </div>
  </div>
</nav>
          
    </div>
  )
}
