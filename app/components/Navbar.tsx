"use client";
import { useRouter } from "next/navigation";
import "./Navbar.css";

export default function Navbar() {
  const router = useRouter();

  const isLoggedIn =
    typeof window !== "undefined"
      ? localStorage.getItem("isLoggedIn")
      : null;

  const currentUser =
    typeof window !== "undefined"
      ? localStorage.getItem("currentUser")
      : null;

  // 🔥 Admin check
  const isAdmin = currentUser === "admin@gmail.com";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    router.push("/login");
  };

  return (
    <div className="navbar">
      {/* Logo */}
      <h2 className="logo" onClick={() => router.push("/")}>
        ⛳ Golf
      </h2>

      {/* Links */}
      <div className="nav-links">
        {!isLoggedIn ? (
          <>
            <button onClick={() => router.push("/login")}>Login</button>
            <button onClick={() => router.push("/signup")}>Signup</button>
          </>
        ) : (
          <>
            <button onClick={() => router.push("/dashboard")}>
              Dashboard
            </button>

            {/* 🔥 Admin only */}
            {isAdmin && (
              <button onClick={() => router.push("/admin")}>
                Admin Panel
              </button>
            )}

            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </div>
  );
}