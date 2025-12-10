import React from "react";

export default function ScoreCard({ title, score, color }) {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-t-4 ${color}`}>
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-600 mb-2">{title}</p>
        <p className="text-4xl font-bold">{score ?? "-"}</p>
        <p className="text-xs text-gray-500 mt-1">/ 10</p>
      </div>
    </div>
  );
}
