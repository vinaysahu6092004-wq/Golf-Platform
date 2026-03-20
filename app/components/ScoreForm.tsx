"use client";
import { useState } from "react";

// ✅ Type defined
type Score = {
  value: number;
  date: string;
};

export default function ScoreForm() {
  const [score, setScore] = useState("");

  // ✅ Load user-specific scores
  const [scores, setScores] = useState<Score[]>(() => {
    if (typeof window !== "undefined") {
      const user = localStorage.getItem("currentUser");
      const key = `scores_${user}`;
      return JSON.parse(localStorage.getItem(key) || "[]");
    }
    return [];
  });

  const addScore = () => {
    if (!score) {
      alert("Enter a score");
      return;
    }

    const numScore = Number(score);

    if (numScore < 1 || numScore > 45) {
      alert("Score must be between 1 and 45");
      return;
    }

    const updatedScores = [...scores];

    if (updatedScores.length >= 5) {
      updatedScores.shift();
    }

    updatedScores.push({
      value: numScore,
      date: new Date().toLocaleDateString(),
    });

    // 🔥 FIX: user-specific save
    const user = localStorage.getItem("currentUser");
    const key = `scores_${user}`;

    localStorage.setItem(key, JSON.stringify(updatedScores));
    setScores(updatedScores);

    setScore("");
  };

  return (
    <div className="mt-5">
      <h2 className="text-xl font-semibold mb-2">Add Score</h2>

      <input
        className="border p-2 mr-2"
        placeholder="Enter score (1-45)"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <button
        onClick={addScore}
        className="bg-purple-500 text-white px-4 py-2"
      >
        Add
      </button>

      <div className="mt-4">
        <h3 className="font-bold">Your Scores:</h3>

        {scores.length === 0 && <p>No scores yet</p>}

        {scores.map((s: Score, index: number) => (
          <p key={index}>
            {s.value} - {s.date}
          </p>
        ))}
      </div>
    </div>
  );
}