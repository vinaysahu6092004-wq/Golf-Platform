"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ScoreForm from "../components/ScoreForm";
import "./page.css";
import { motion } from "framer-motion";

export default function Dashboard() {
  const router = useRouter();

  // ✅ Auth checking state (NO FLASH FIX)
  const [checkingAuth, setCheckingAuth] = useState(true);

  // ✅ Get current user
  const user =
    typeof window !== "undefined"
      ? localStorage.getItem("currentUser")
      : null;

  // ✅ Auth check
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      router.push("/login");
    } else {
      setCheckingAuth(false); // allow render
    }
  }, []);

  // 🛑 STOP RENDER until auth check done
  if (checkingAuth) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

  // ✅ Subscription state (user-specific)
  const [subscribed, setSubscribed] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem(`subscribed_${user}`) === "true";
    }
    return false;
  });

  // ✅ Draw states
  const [drawNumbers, setDrawNumbers] = useState<number[]>([]);
  const [result, setResult] = useState<number | null>(null);

  // 💳 Payment state
  const [loadingPayment, setLoadingPayment] = useState(false);

  // 💳 Fake Payment
  const handlePayment = () => {
    setLoadingPayment(true);

    setTimeout(() => {
      localStorage.setItem(`subscribed_${user}`, "true");
      setSubscribed(true);
      setLoadingPayment(false);

      alert("Payment Successful 🎉");
    }, 2000);
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("currentUser");
    router.push("/login");
  };

  // ✅ Draw logic
  const generateDraw = () => {
    let numbers: number[] = [];

    while (numbers.length < 5) {
      let num = Math.floor(Math.random() * 45) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }

    setDrawNumbers(numbers);

    const scores = JSON.parse(
      localStorage.getItem(`scores_${user}`) || "[]"
    );

    const values = scores.map((s: any) => s.value);

    const matches = values.filter((v: number) =>
      numbers.includes(v)
    ).length;

    setResult(matches);
  };

  return (
    <div className="dashboard-container">
      <motion.div
        className="dashboard-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* 🔥 Top Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "15px",
          }}
        >
          <p>👤 {user}</p>

          <button
            onClick={handleLogout}
            className="btn btn-blue"
            style={{ width: "auto", padding: "6px 12px" }}
          >
            Logout
          </button>
        </div>

        <h1 className="dashboard-title">Dashboard 🎯</h1>

        {!subscribed ? (
          <div>
            <p className="status-text">You are not subscribed</p>

            {/* 💳 Fake Payment Button */}
            <motion.button
              onClick={handlePayment}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              className="btn btn-blue"
              disabled={loadingPayment}
            >
              {loadingPayment
                ? "Processing Payment..."
                : "Pay ₹99 & Subscribe 💳"}
            </motion.button>
          </div>
        ) : (
          <div>
            <p className="status-text text-green-400 font-bold">
              Subscription Active ✅
            </p>

            <ScoreForm />

            {/* 🎯 Draw Section */}
            <div className="mt-5">
              <motion.button
                onClick={generateDraw}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className="btn btn-red"
              >
                Run Draw 🎯
              </motion.button>

              {drawNumbers.length > 0 && (
                <motion.div
                  className="draw-box"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <p className="numbers">
                    Draw Numbers:{" "}
                    {drawNumbers.map((num, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        style={{
                          marginRight: "8px",
                          display: "inline-block",
                        }}
                      >
                        {num}
                      </motion.span>
                    ))}
                  </p>

                  <p className="numbers">
                    Your Matches: {result}
                  </p>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}