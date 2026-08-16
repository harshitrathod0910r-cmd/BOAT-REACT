import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Assets/CSS/Login.css";

export default function Login() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

const handleLogin = (e) => {
  e.preventDefault();

  if (user.email === "" || user.password === "") {
    alert("Please fill all fields");
    return;
  }

  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    alert("No account found. Please register first.");
    navigate("/register");
    return;
  }

  if (
    user.email === savedUser.email &&
    user.password === savedUser.password
  ) {
    alert("Login Successful");

    // Save login status
    localStorage.setItem("isLoggedIn", "true");

    navigate("/");
  } else {
    alert("Invalid Email or Password");
  }
};

  return (
    <div className="login-container">
      <div className="login-box">
        <img
          src="https://www.boat-lifestyle.com/cdn/shop/files/boAt_logo_black_24889e30-925c-4185-a028-9fef497a8e44.svg?v=1732879339"
          alt="boat"
          className="logo"
        />

        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
          />

          <button type="submit">Login</button>
        </form>

        <p>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/register")}
            style={{ color: "blue", cursor: "pointer" }}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}