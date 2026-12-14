
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import AboutUs from "./components/AboutUs";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import "./App.css";

function Home() {
  return (
    <div className="landing-page">
      <nav className="landing-navbar">
        <Link to="/" className="brand">
          🌿 Paradise Nursery
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/plants">Plants</Link>
        </div>
      </nav>

      <div className="hero-content">
        <h1>Paradise Nursery</h1>
        <h2>Bring Nature Into Your Home</h2>

        <p>
          Discover our beautiful collection of indoor plants,
          flowering plants, and air-purifying plants.
          Make your home greener, healthier, and happier.
        </p>

        <Link to="/plants" className="get-started-button">
          Get Started →
        </Link>
      </div>

      <div className="hero-footer">
        <p>Grow Happiness, One Plant at a Time 🌱</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
