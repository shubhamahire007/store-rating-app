import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    await login(formData.email, formData.password);
  };

  if (user) {
    if (user.role === "System Administrator") return navigate("/admin");
    if (user.role === "Store Owner") return navigate("/store-dashboard");
    return navigate("/dashboard");
  }

  return (
    <form onSubmit={onSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={onChange}
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        onChange={onChange}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
