"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

type Winner = {
  matches: number;
  date: string;
};

export default function Admin() {
  const router = useRouter();

  const [drawNumbers, setDrawNumbers] = useState<number[]>([]);
  const [winners, setWinners] = useState<Winner[]>([]);
  const [loading, setLoading] = useState(true); // 🔥 important

  // ✅ Admin protection (NO ALERT)
  useEffect(() => {
    const user = localStorage.getItem("currentUser");

    if (user !== "admin@gmail.com") {
      router.push("/");
      return;
    }

    const stored = JSON.parse(localStorage.getItem("winners") || "[]");
    setWinners(stored);

    setLoading(false); // ✅ allow render
  }, []);

  // 🔥 STOP rendering until check complete
  if (loading) {
    return null; // ya spinner dikha sakta hai
  }

  // ✅ Draw logic
  const runDraw = () => {
    let numbers: number[] = [];

    while (numbers.length < 5) {
      let num = Math.floor(Math.random() * 45) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }

    setDrawNumbers(numbers);

    const user = localStorage.getItem("currentUser");
    const scores = JSON.parse(
      localStorage.getItem(`scores_${user}`) || "[]"
    );

    const values = scores.map((s: any) => s.value);

    const matches = values.filter((v: number) =>
      numbers.includes(v)
    ).length;

    const winnerData: Winner = {
      matches,
      date: new Date().toLocaleString(),
    };

    const prevWinners = JSON.parse(
      localStorage.getItem("winners") || "[]"
    );

    const updated = [...prevWinners, winnerData];

    localStorage.setItem("winners", JSON.stringify(updated));
    setWinners(updated);
  };

  return (
    <div className="dashboard-container">
      <motion.div
        className="dashboard-card"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="dashboard-title">Admin Panel 👨‍💼</h1>

        <motion.button
          onClick={runDraw}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className="btn btn-red"
        >
          Run Monthly Draw 🎯
        </motion.button>

        {drawNumbers.length > 0 && (
          <motion.div
            className="draw-box"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="numbers">
              Draw Numbers:{" "}
              {drawNumbers.map((num, i) => (
                <motion.span
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  style={{ marginRight: "8px" }}
                >
                  {num}
                </motion.span>
              ))}
            </p>
          </motion.div>
        )}

        <div className="mt-5">
          <h2 className="text-xl font-bold mb-2">
            Winners History 🏆
          </h2>

          {winners.length === 0 && <p>No winners yet</p>}

          {winners.map((w, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              Matches: {w.matches} | Date: {w.date}
            </motion.p>
          ))}
        </div>
      </motion.div>
    </div>
  );
}