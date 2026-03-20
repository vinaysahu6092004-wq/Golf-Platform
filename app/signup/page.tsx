"use client";
import { useState } from "react";
import "./page.css";
import { useRouter } from "next/navigation";
export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleSignup = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));

    router.push("/login");
  };

  return (
  <div className="signup-container">
    <div className="signup-card">

      <h1 className="signup-title">Create Account 🚀</h1>
      <p className="signup-subtitle">
        Join and start your journey
      </p>

      <input
        className="signup-input"
        placeholder="Enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="signup-input"
        type="password"
        placeholder="Enter your password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="signup-button"
        onClick={handleSignup}
      >
        Signup
      </button>

    </div>
  </div>
);
}