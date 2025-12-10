import React from "react";
import { Upload } from "lucide-react";

export default function FileUpload({
  file,
  dragActive,
  handleDrag,
  handleDrop,
  handleFileSelect
}) {
  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
        dragActive
          ? "border-blue-500 bg-blue-50"
          : file
          ? "border-green-500 bg-green-50"
          : "border-gray-300 hover:border-blue-400 bg-gray-50"
      }`}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept=".pdf"
        onChange={handleFileSelect}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />

      {!file ? (
        <div>
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-700 font-medium mb-1">
            Drop your PDF here or click to browse
          </p>
          <p className="text-xs text-gray-500">
            Maximum file size: 10MB
          </p>
        </div>
      ) : (
        <div>
          <p className="text-gray-800 font-semibold">{file.name}</p>
          <span className="text-gray-500 text-sm">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </span>
        </div>
      )}
    </div>
  );
}
