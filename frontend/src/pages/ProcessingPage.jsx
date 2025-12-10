// src/pages/ProcessingPage.jsx
import React, { useEffect, useState } from "react";
import { Loader2, CheckCircle, Clock, Sparkles } from "lucide-react";
import { pollN8N } from "../api/n8n";
import { useNavigate } from "react-router-dom";

export default function ProcessingPage({ paperId, setReview }) {
  const [agents, setAgents] = useState([
    { name: "Methodology Agent", status: "active", icon: "🔍" },
    { name: "Plagiarism Detector", status: "pending", icon: "📄" },
    { name: "Novelty Analyzer", status: "pending", icon: "📚" },
    { name: "Meta Reviewer", status: "pending", icon: "🏅" }
  ]);
  const navigate = useNavigate();

  // visual agent progression
  useEffect(() => {
    const timers = [];
    agents.forEach((_, i) => {
      timers.push(setTimeout(() => {
        setAgents(prev => prev.map((a, idx) => idx === i ? { ...a, status: "active" } : idx < i ? { ...a, status: "completed" } : a));
      }, i * 2000));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  // poll n8n
  useEffect(() => {
    if (!paperId) return;
    let stopped = false;

    const doPoll = async () => {
      try {
        const res = await pollN8N(paperId);
        if (!res) return;
        if (res.status === "completed") {
          if (stopped) return;
          setReview(res);
          navigate("/result");
        } else if (res.status === "failed") {
          alert("Processing failed. Check n8n logs.");
        }
      } catch (err) {
        // ignore transient errors
        console.error("poll error", err);
      }
    };

    doPoll();
    const iv = setInterval(doPoll, 3000);
    return () => { stopped = true; clearInterval(iv); };
  }, [paperId, setReview, navigate]);

  return (
    <div className="min-h-screen bg-linear-to-br flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-block bg-linear-to-r p-4 rounded-full mb-4 animate-float">
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Agents Analyzing Your Paper</h1>
          <p className="text-gray-600">This may take a few minutes.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="space-y-4">
            {agents.map((agent, index) => (
              <div key={index} className={`flex items-center space-x-4 p-4 rounded-xl ${agent.status === 'active' ? 'bg-blue-50 border-2 border-blue-200' : agent.status === 'completed' ? 'bg-green-50 border-2 border-green-200' : 'bg-gray-50 border-2 border-gray-200'}`}>
                <div className="text-3xl">{agent.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{agent.name}</h3>
                  <p className="text-sm text-gray-600">{agent.status === "active" ? "Analyzing..." : agent.status === "completed" ? "Completed" : "Waiting..."}</p>
                </div>
                <div>
                  {agent.status === 'active' && <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />}
                  {agent.status === 'completed' && <CheckCircle className="w-6 h-6 text-green-600" />}
                  {agent.status === 'pending' && <Clock className="w-6 h-6 text-gray-400" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
