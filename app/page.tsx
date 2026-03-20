"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      <motion.div
        className="w-full max-w-xl p-8 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl text-center"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >

        {/* Title */}
        <h1 className="text-4xl font-bold mb-4">
          ⛳ Golf Charity Platform
        </h1>

        <p className="text-gray-300 mb-6">
          Play. Contribute. Win Rewards 🎯
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-4">

          <motion.button
            onClick={() => router.push("/login")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="bg-green-500 py-3 rounded-lg text-white font-semibold shadow-lg hover:shadow-green-500/50"
          >
            Login
          </motion.button>

          <motion.button
            onClick={() => router.push("/signup")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="bg-blue-500 py-3 rounded-lg text-white font-semibold shadow-lg hover:shadow-blue-500/50"
          >
            Signup
          </motion.button>

          <motion.button
            onClick={() => router.push("/dashboard")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="bg-purple-500 py-3 rounded-lg text-white font-semibold shadow-lg hover:shadow-purple-500/50"
          >
            Dashboard
          </motion.button>

          <motion.button
            onClick={() => router.push("/admin")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            className="bg-red-500 py-3 rounded-lg text-white font-semibold shadow-lg hover:shadow-red-500/50"
          >
            Admin Panel
          </motion.button>

        </div>

      </motion.div>
    </div>
  );
}
