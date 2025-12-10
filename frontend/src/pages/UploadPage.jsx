import React, { useState } from "react";
import { FileText, Github, Loader2, Zap } from "lucide-react";
import FileUpload from "../components/FileUpload";
import { triggerN8N } from "../api/n8n";

export default function UploadPage({ setPaperId, setCurrentPage, file, setFile }) {
  const [uploading, setUploading] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Please upload a PDF first!");

    setUploading(true);

    try {
      const response = await triggerN8N(file, repoUrl || "");
      const id = response.data.paper_id;

      setPaperId(id);
      setCurrentPage("processing");
    } catch (err) {
      alert("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex justify-center items-center px-4 py-10">
      
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/40 p-10">
        
        <div className="text-center mb-10">
          <div className="mx-auto w-max bg-linear-to-r from-blue-600 to-purple-600 p-4 rounded-2xl shadow-lg">
            <FileText className="text-white w-8 h-8" />
          </div>

          <h1 className="text-4xl font-bold mt-4 tracking-tight text-gray-900">
            AI Research Paper Review
          </h1>
          <p className="text-gray-600 mt-1 text-sm">Multi-Agent AI Powered Evaluation System</p>
        </div>

        {/* Upload */}
        <FileUpload file={file} setFile={setFile} />

        {/* GitHub Input */}
        <div className="mt-6">
          <label className="text-sm font-semibold text-gray-700">GitHub Repository (Optional)</label>

          <div className="relative mt-2">
            <Github className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="https://github.com/user/repo"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              className="w-full pl-10 pr-3 py-3 border rounded-xl bg-white/70 backdrop-blur-lg focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={handleUpload}
          disabled={uploading || !file}
          className="mt-8 w-full py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-xl shadow-lg flex justify-center items-center gap-2 hover:scale-[1.02] hover:shadow-xl transition-all disabled:opacity-50"
        >
          {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
          {uploading ? "Starting review..." : "Start AI Review"}
        </button>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mt-10">
          <Feature icon="🧠" label="Multi-Agent Analysis" />
          <Feature icon="📊" label="Quality Scoring" />
          <Feature icon="📄" label="Detailed Reports" />
        </div>
      </div>
    </div>
  );
}

function Feature({ icon, label }) {
  return (
    <div className="text-center bg-white/60 backdrop-blur-md p-4 rounded-xl shadow-sm border border-white/40">
      <div className="text-2xl">{icon}</div>
      <p className="mt-1 text-xs font-medium text-gray-700">{label}</p>
    </div>
  );
}
