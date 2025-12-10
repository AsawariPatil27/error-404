// src/components/ScoreCard.jsx
import React from "react";

export default function ScoreCard({ title, score, color }) {
  const getScoreColor = (s) => (s >= 8 ? "text-green-600" : s >= 6 ? "text-yellow-600" : "text-red-600");
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-t-4 ${color}`}>
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-600 mb-2">{title}</p>
        <p className={`text-4xl font-bold ${getScoreColor(score)}`}>{score ?? "—"}</p>
        <p className="text-xs text-gray-500 mt-1">/ 10</p>
      </div>
    </div>
  );
}
