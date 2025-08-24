// frontend/src/pages/Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { name, email, address, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/signup", { name, email, address, password });
   
      navigate("/login");
    } catch (err) {
      setError(
        err.response.data.errors
          ? err.response.data.errors[0].msg
          : "An error occurred."
      );
    }
  };

  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <h2>Create Your Account</h2>
      {error && <p className="error-msg">{error}</p>}
      <input
        type="text"
        name="name"
        placeholder="Full Name (min 20 chars)"
        value={name}
        onChange={onChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={email}
        onChange={onChange}
        required
      />
      <textarea
        name="address"
        placeholder="Address (max 400 chars)"
        value={address}
        onChange={onChange}
      ></textarea>
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={password}
        onChange={onChange}
        required
      />
      <p className="form-hint">
        Password must be 8-16 characters, with one uppercase & one special
        character.
      </p>
      <button type="submit">Sign Up</button>
    </form>
  );
};

export default Signup;
