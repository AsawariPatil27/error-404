// src/pages/UploadPage.jsx
import React, { useState } from "react";
import { FileText, Loader2, Zap } from "lucide-react";
import FileUpload from "../components/FileUpload";
import { triggerN8N } from "../api/n8n";
import { useNavigate } from "react-router-dom";

export default function UploadPage({ setPaperId, file, setFile }) {
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file) return alert("Please upload a PDF first!");
    setUploading(true);

    try {
      const paperIdLocal = `paper_${Date.now()}`;
      const resp = await triggerN8N({ file, paperId: paperIdLocal });
      // n8n should acknowledge; we proceed to processing with paperId
      setPaperId(paperIdLocal);
      navigate("/processing");
    } catch (err) {
      console.error(err);
      alert("Upload failed. Check n8n webhook.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br flex justify-center items-center px-4 py-12">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-linear-to-r p-3 rounded-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Research Paper Review</h1>
          <p className="text-gray-600 text-lg">Multi-Agent AI System for Comprehensive Paper Analysis</p>
        </div>

        <FileUpload file={file} setFile={setFile} />

        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="w-full mt-6 bg-linear-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-semibold hover:shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          {uploading ? (<><Loader2 className="w-5 h-5 animate-spin" /> <span>Uploading & Starting Review...</span></>) : (<><Zap className="w-5 h-5" /><span>Start AI Review</span></>)}
        </button>

        <div className="grid grid-cols-3 gap-4 mt-8">
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <div className="text-xs font-medium text-gray-700">Multi-Agent Analysis</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <div className="text-xs font-medium text-gray-700">Quality Scoring</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center">
            <div className="text-xs font-medium text-gray-700">Detailed Reports</div>
          </div>
        </div>
      </div>
    </div>
  );
}
