import React from "react";
import { FileText, AlertCircle, CheckCircle } from "lucide-react";

export default function ResultPage({ review, resetApp }) {
  const badgeStyles = {
    Accept: "bg-green-100 text-green-800 border-green-300",
    Reject: "bg-red-100 text-red-800 border-red-300",
    Revise: "bg-yellow-100 text-yellow-800 border-yellow-300",
  };

  const scoreColor = (score) =>
    score >= 8 ? "text-green-600" : score >= 6 ? "text-yellow-600" : "text-red-600";

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 p-10">
      
      <div className="text-center mb-12">
        <div className="mx-auto w-max bg-linear-to-r from-blue-600 to-purple-600 p-4 rounded-2xl shadow-lg">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-4xl font-bold mt-4">Review Complete</h1>
        <p className="text-gray-600">Paper ID: {review.paper_id}</p>
      </div>

      {/* Decision Badge */}
      <div className="text-center mb-10">
        <span className={`px-8 py-4 rounded-full border-2 text-xl font-bold ${badgeStyles[review.decision]}`}>
          {review.decision}
        </span>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <ScoreCard title="Method Quality" score={review.MQS} color="border-blue-500" scoreColor={scoreColor} />
        <ScoreCard title="Reproducibility" score={review.RIS} color="border-purple-500" scoreColor={scoreColor} />
        <ScoreCard title="Novelty" score={review.NCS} color="border-green-500" scoreColor={scoreColor} />
      </div>

      {/* Detailed Report */}
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/40 mb-10">
        <h2 className="text-2xl font-bold flex items-center">
          <FileText className="w-6 h-6 text-blue-600 mr-2" />
          Detailed Report
        </h2>

        <pre className="mt-4 bg-gray-50 p-6 rounded-xl whitespace-pre-wrap text-gray-700 text-sm font-mono leading-relaxed">
          {review.report}
        </pre>
      </div>

      {/* Flaws */}
      <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/40">
        <h2 className="text-2xl font-bold flex items-center">
          <AlertCircle className="w-6 h-6 text-orange-600 mr-2" />
          Identified Issues
        </h2>

        <div className="mt-4 space-y-6">
          {Object.entries(review.flaws).map(([category, issues]) => (
            <div key={category} className="border-l-4 border-orange-400 pl-4">
              <h3 className="font-semibold capitalize text-gray-900">{category}</h3>
              <ul className="list-disc ml-6 text-gray-700 mt-2">
                {issues.map((i, idx) => (
                  <li key={idx}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={resetApp}
        className="mt-12 block mx-auto px-10 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:scale-105 transition-transform"
      >
        Review Another Paper
      </button>
    </div>
  );
}

function ScoreCard({ title, score, color, scoreColor }) {
  return (
    <div className={`bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-8 border-t-4 ${color}`}>
      <p className="text-sm font-semibold text-gray-600 mb-2">{title}</p>
      <p className={`text-4xl font-bold ${scoreColor(score)}`}>{score}</p>
      <p className="text-xs text-gray-500 mt-1">/ 10</p>
    </div>
  );
}
