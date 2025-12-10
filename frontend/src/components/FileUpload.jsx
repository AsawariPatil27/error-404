// src/components/FileUpload.jsx
import React, { useState } from "react";
import { Upload, CheckCircle, FileText, Shield } from "lucide-react";

export default function FileUpload({ file, setFile }) {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault(); e.stopPropagation(); setDragActive(false);
    if (e.dataTransfer?.files?.[0]) setFile(e.dataTransfer.files[0]);
  };

  const handleSelect = (e) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
        dragActive ? "border-blue-500 bg-blue-50" : file ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-blue-400 bg-gray-50"
      }`}
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="application/pdf"
        onChange={handleSelect}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />

      {!file ? (
        <div>
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-700 font-medium mb-1">Drop your PDF here or click to browse</p>
          <p className="text-xs text-gray-500">Maximum file size: 10MB</p>
        </div>
      ) : (
        <div className="flex items-center justify-center space-x-3">
          <CheckCircle className="w-8 h-8 text-green-600" />
          <div className="text-left">
            <p className="text-sm font-semibold text-gray-900">{file.name}</p>
            <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        </div>
      )}
    </div>
  );
}
