import React from "react";
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"><b>Creative Waves</b></div>
      <ul>
        <li><a href="#home" className="active">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#connect">Connect</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
