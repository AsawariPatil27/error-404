import React, { useEffect, useState } from "react";
import { Loader2, CheckCircle, Clock } from "lucide-react";
import { supabase } from "../api/supabaseClient";

export default function ProcessingPage({ paperId, setReview, setCurrentPage }) {
  const [agents, setAgents] = useState([
    { name: "Methodology Agent", status: "active", icon: "🔍" },
    { name: "Plagiarism Detector", status: "pending", icon: "📝" },
    { name: "Novelty Analyzer", status: "pending", icon: "📚" },
    { name: "Meta Reviewer", status: "pending", icon: "🏆" }
  ]);

  useEffect(() => {
    const poll = setInterval(async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("paper_id", paperId)
        .single();

      if (data?.status === "completed") {
        setAgents((prev) => prev.map((a) => ({ ...a, status: "completed" })));
        setReview(data);
        setCurrentPage("result");
        clearInterval(poll);
      }
    }, 3500);

    return () => clearInterval(poll);
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-10">

      <div className="text-center mb-12">
        <Loader2 className="w-16 h-16 text-purple-600 animate-spin mx-auto" />
        <h1 className="text-3xl font-bold mt-6 text-gray-900">Analyzing Your Paper</h1>
        <p className="text-gray-600 mt-1">Our AI agents are working… this may take 2–3 minutes.</p>
      </div>

      <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40 w-full max-w-3xl">
        {agents.map((agent, i) => (
          <div
            key={i}
            className={`flex items-center justify-between px-6 py-4 w-full rounded-2xl mb-4 border transition-all ${
              agent.status === "active"
                ? "bg-purple-50 border-purple-300 shadow-md"
                : agent.status === "completed"
                ? "bg-green-50 border-green-300"
                : "bg-gray-50 border-gray-200"
            }`}
          >
            <div className="text-3xl">{agent.icon}</div>

            <div className="flex-1 ml-4">
              <h2 className="font-semibold text-gray-900">{agent.name}</h2>
              <p className="text-sm text-gray-600">
                {agent.status === "active"
                  ? "Analyzing…"
                  : agent.status === "completed"
                  ? "Completed"
                  : "Waiting…"}
              </p>
            </div>

            {agent.status === "active" && <Loader2 className="w-6 h-6 animate-spin text-purple-600" />}
            {agent.status === "completed" && <CheckCircle className="w-6 h-6 text-green-600" />}
            {agent.status === "pending" && <Clock className="w-6 h-6 text-gray-400" />}
          </div>
        ))}
      </div>
    </div>
  );
}
