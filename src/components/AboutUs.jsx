
import React from "react";
import { Link } from "react-router-dom";

function AboutUs() {
  return (
    <div className="about-page">
      <div className="about-container">
        <h1>About Paradise Nursery</h1>

        <p>
          Welcome to Paradise Nursery, your destination for beautiful
          indoor and outdoor plants. We believe that plants bring
          happiness, freshness, and positive energy into every home.
        </p>

        <p>
          Our nursery offers a carefully selected collection of
          houseplants, flowering plants, and air-purifying plants.
          Whether you are a beginner or an experienced plant lover,
          we have something special for you.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to make every home greener by providing
          healthy, affordable, and high-quality plants while
          encouraging sustainable living.
        </p>

        <Link to="/plants" className="primary-button">
          Explore Our Plants
        </Link>
      </div>
    </div>
  );
}

export default AboutUs;
