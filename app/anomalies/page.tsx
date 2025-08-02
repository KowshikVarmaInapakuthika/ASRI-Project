"use client";

import { useEffect, useState } from "react";

type RiskData = {
  Volatility: number;
  VaR_95: number;
  Anomalies: string[];
};

export default function AnomaliesPage() {
  const [riskData, setRiskData] = useState<RiskData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/risk")
      .then((res) => res.json())
      .then((data) => setRiskData(data))
      .catch(() => setError("Failed to load anomalies"));
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-12">
      <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">
        Anomaly Log
      </h1>

      {error && <p className="text-red-400">{error}</p>}
      {riskData ? (
        <table className="w-full max-w-3xl bg-white/5 border border-red-400/30 rounded-xl backdrop-blur-md shadow-lg shadow-red-500/20">
          <thead>
            <tr className="text-left text-red-400">
              <th className="p-4">Date</th>
            </tr>
          </thead>
          <tbody>
            {riskData.Anomalies.map((date, i) => (
              <tr key={i} className="border-t border-white/10 hover:bg-white/10 transition">
                <td className="p-4">{date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-gray-400">Loading anomalies...</p>
      )}
    </div>
  );
}
