import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      <h1>Welcome to the Store Rating Platform</h1>
      <p>Your one-stop solution to find and rate local stores.</p>
      {!user && (
        <div className="home-actions">
          <Link to="/signup" className="btn btn-primary">
            Get Started
          </Link>
          <Link to="/login" className="btn">
            Login
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
