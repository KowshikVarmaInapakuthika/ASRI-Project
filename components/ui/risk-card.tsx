"use client";

import React from "react";

interface RiskCardProps {
  title: string;
  value: React.ReactNode; // ✅ allows both strings and JSX
  highlight?: boolean;
}

export function RiskCard({ title, value, highlight }: RiskCardProps) {
  return (
    <div
      className={`rounded-xl p-6 shadow-lg transition-transform transform hover:scale-105 ${
        highlight ? "bg-gradient-to-r from-cyan-500 to-pink-500 text-black" : "bg-black/40 text-white"
      }`}
    >
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <p className="text-3xl font-extrabold">{value}</p>
    </div>
  );
}
