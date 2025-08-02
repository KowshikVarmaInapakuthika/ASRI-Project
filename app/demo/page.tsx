"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { RiskCard } from "@/components/ui/risk-card";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Types for backend
type RiskData = {
  Volatility: number;
  VaR_95: number;
  Anomalies: string[];
};

export default function DemoDashboard() {
  const [riskData, setRiskData] = useState<RiskData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/risk")
      .then((res) => {
        if (!res.ok) throw new Error("API error: " + res.status);
        return res.json();
      })
      .then((data: RiskData) => setRiskData(data))
      .catch((err) => {
        console.error("API fetch failed:", err);
        setError("Failed to load risk data");
      });
  }, []);

  // Mock chart data
  const chartData = [
    { date: "Jan", vol: 0.12 },
    { date: "Feb", vol: 0.15 },
    { date: "Mar", vol: 0.21 },
    { date: "Apr", vol: 0.18 },
    { date: "May", vol: 0.25 },
    { date: "Jun", vol: 0.19 },
  ];

  return (
    <div className="relative min-h-screen text-white flex flex-col items-center justify-center p-12 overflow-hidden">
      {/* Cosmic animated background */}
      <CanvasRevealEffect />

      {/* Title */}
      <h1 className="relative z-10 text-5xl font-extrabold tracking-tight mb-12 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-400 to-cyan-400">
        ASRI Cosmic Risk Dashboard
      </h1>

      {/* Error message */}
      {error && <p className="relative z-10 text-red-400">{error}</p>}

      {/* Cards */}
      {riskData ? (
        <motion.div
          className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <RiskCard
            title="Volatility"
            value={(riskData.Volatility * 100).toFixed(2) + "%"} // ✅ string
            highlight
          />
          <RiskCard
            title="VaR (95%)"
            value={(riskData.VaR_95 * 100).toFixed(2) + "%"} // ✅ string
          />
          <RiskCard
            title="Anomalies"
            value={`${riskData.Anomalies.length} flagged`} // ✅ string
          />
        </motion.div>
      ) : (
        <p className="relative z-10 text-gray-400 animate-pulse">
          Loading risk metrics...
        </p>
      )}

      {/* Line Chart */}
      <div className="relative z-10 mt-16 w-full max-w-4xl h-64 p-4 rounded-2xl backdrop-blur-md bg-black/30 border border-cyan-400/30 shadow-lg shadow-cyan-500/20">
        {riskData ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="date" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid cyan",
                }}
                labelStyle={{ color: "white" }}
              />
              <Line
                type="monotone"
                dataKey="vol"
                stroke="cyan"
                strokeWidth={3}
                dot={{ r: 5, fill: "pink" }}
                activeDot={{ r: 8, fill: "white" }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-gray-400 animate-pulse">Preparing chart...</p>
        )}
      </div>
    </div>
  );
}
