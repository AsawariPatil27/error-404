// src/pages/ResultPage.jsx
import React from "react";
import { FileText, AlertCircle, CheckCircle, Zap, ArrowRight } from "lucide-react";
import ScoreCard from "../components/ScoreCard";
import DecisionBadge from "../components/DecisionBadge";

export default function ResultPage({ review, resetApp }) {
  if (!review) return null;

  const MQS = review.MQS ?? review.mqs;
  const RIS = review.RIS ?? review.ris;
  const NCS = review.NCS ?? review.ncs;

  return (
    <div className="min-h-screen bg-linear-to-br py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-linear-to-r px-4 py-3 rounded-xl mb-4">
            <CheckCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Review Complete</h1>
          <p className="text-gray-600">Paper ID: {review.paperId ?? review.paper_id}</p>
        </div>

        <div className="text-center mb-8">
          <DecisionBadge decision={review.decision} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <ScoreCard title="Method Quality" score={MQS} color="border-blue-500" />
          <ScoreCard title="Reproducibility" score={RIS} color="border-purple-500" />
          <ScoreCard title="Novelty" score={NCS} color="border-emerald-500" />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 border border-gray-100">
          <h2 className="text-2xl font-bold flex items-center gap-2"><FileText className="w-6 h-6 text-blue-600" /> Detailed Report</h2>
          <pre className="mt-4 bg-gray-50 p-4 rounded text-sm whitespace-pre-wrap text-gray-700">{review.report}</pre>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-2xl font-bold flex items-center gap-2"><AlertCircle className="w-6 h-6 text-amber-600" /> Identified Issues</h2>
          <div className="mt-4 space-y-4">
            {review.flaws && Object.entries(review.flaws).map(([cat, issues], idx) => (
              <div key={idx} className="border-l-4 border-amber-400 pl-4">
                <h3 className="font-semibold capitalize">{cat}</h3>
                <ul className="ml-4 list-disc">
                  {issues.map((it, i) => <li key={i} className="text-gray-700 flex items-start gap-2"><ArrowRight className="w-4 h-4 text-amber-600 mr-1" /> {it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-6">
          <button onClick={resetApp} className="px-8 py-3 bg-linear-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold flex items-center gap-2 mx-auto">
            <Zap className="w-5 h-5" /> Review Another Paper
          </button>
        </div>
      </div>
    </div>
  );
}
