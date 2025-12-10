// src/components/DecisionBadge.jsx
import React from "react";

export default function DecisionBadge({ decision }) {
  const styles = {
    Accept: "bg-green-100 text-green-800 border-green-300",
    Reject: "bg-red-100 text-red-800 border-red-300",
    Revise: "bg-yellow-100 text-yellow-800 border-yellow-300",
  };
  return (
    <div className={`inline-block px-8 py-4 rounded-full border-2 ${styles[decision] || "bg-gray-100 text-gray-800 border-gray-300"}`}>
      <span className="text-2xl font-bold">{decision || "Pending"}</span>
    </div>
  );
}
