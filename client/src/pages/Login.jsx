import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import "./Auth.css";
import { toast } from "react-toastify";

const Login = () => {

  // ✅ Hooks MUST be here (inside component)
const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);
  const [showPassword, setShowPassword] = useState(false);

  const [userData, setUserData] = useState({
    email: '',
    password: '',
  });
useEffect(() => {
  if (darkMode) {
    document.body.classList.add("dark");
    localStorage.setItem("darkMode", "true");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("darkMode", "false");
  }
}, [darkMode]);


  // ✅ 3. handler functions
  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };
  

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:3001/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      toast.error(data.message);
      return;
    }

    toast.success("Logged in successfully 🎉");
    localStorage.setItem("token", data.token);
    window.location.href = "/";
  } catch (error) {
    toast.error("Something went wrong. Try again.");
  }
};


  return (
<div className="auth-container">
      <div className="auth-card">

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={userData.email}
            onChange={handleChange}
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            name="password"
            value={userData.password}
            onChange={handleChange}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈 Hide" : "👁️ Show"}
          </button>

          <button type="submit">Login</button>
        </form>

        <p>
          Don’t have an account? <Link to="/register">Register</Link>
        </p>
        <p
  style={{
    fontSize: "13px",
    color: "#e5b346ff",
    marginBottom: "10px",
    cursor: "pointer",
  }}
>
  🚀 Built by{" "}
  <a
  href="https://github.com/manju0309"
  target="_blank"
  rel="noopener noreferrer"
  style={{
    color: "#e5a046ff",
    textDecoration: "none",
    fontWeight: "bold",
  }}
  onMouseOver={(e) => (e.target.style.textDecoration = "underline")}
  onMouseOut={(e) => (e.target.style.textDecoration = "none")}
>
  Manjusree
</a>
</p>
      </div>
    </div>
  );
};

export default Login;
