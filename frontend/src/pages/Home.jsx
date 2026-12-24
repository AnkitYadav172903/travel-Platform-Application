import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to ApnaVaas</h1>
      <p>Your trusted travel platform for booking accommodations and experiences.</p>
      <Link to="/services" className="btn">Explore Services</Link>
    </div>
  );
};

export default Home;