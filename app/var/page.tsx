"use client";

import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from "recharts";

type RiskData = {
  Volatility: number;
  VaR_95: number;
  Anomalies: string[];
};

export default function VarPage() {
  const [riskData, setRiskData] = useState<RiskData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/risk")
      .then((res) => res.json())
      .then((data) => setRiskData(data))
      .catch(() => setError("Failed to load VaR data"));
  }, []);

  const chartData = riskData
    ? [
        { label: "Current VaR", var: riskData.VaR_95 },
        { label: "Benchmark", var: -0.02 },
      ]
    : [];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-12">
      <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">
        VaR Details
      </h1>

      {error && <p className="text-red-400">{error}</p>}
      {riskData ? (
        <div className="w-full max-w-4xl h-80 bg-white/5 rounded-2xl border border-purple-400/30 backdrop-blur-md shadow-lg shadow-purple-500/20 p-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis dataKey="label" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Area type="monotone" dataKey="var" stroke="purple" fill="purple" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p className="text-gray-400">Loading VaR...</p>
      )}
    </div>
  );
}
