import "../Styles/auth.css";
import React, { useState } from "react";
import { register } from "../Services/authServices";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email , setEmail] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await register(username, email, password);

      // ✅ Clear inputs
      setUsername("");
      setPassword("");
      setEmail("");

      setMessage("✅ Registration successful! Please login.");

    } catch (error) {
      setMessage("❌ Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <h2>Banking App - Register</h2>

      <form className="auth-card" onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>

        {message && <p className="message">{message}</p>}
      </form>

      {/* ✅ Login link */}
      <div className="auth-link">
        Already have an account?{" "}
        <span className="link" onClick={() => navigate("/login")}>
          Login
        </span>
      </div>
    </div>
  );
};

export default Register;
