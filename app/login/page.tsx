"use client";
import { useState } from "react";
import "./page.css";
import { useRouter } from "next/navigation";
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
 const handleLogin = () => {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  if (email === storedUser.email && password === storedUser.password) {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("currentUser", email);
  router.push("/dashboard");
} else {
    alert("Invalid credentials");
  }
};

  return (
  <div className="login-container">
    <div className="login-card">
      
      <h1 className="login-title">Welcome Back 👋</h1>

      <input
        className="login-input"
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="login-input"
        type="password"
        placeholder="Enter your password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="login-button"
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  </div>
);
}