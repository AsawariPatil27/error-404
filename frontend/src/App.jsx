// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import ProcessingPage from "./pages/ProcessingPage";
import ResultPage from "./pages/ResultPage";

function AppRoutes() {
  const [paperId, setPaperId] = useState(null);
  const [file, setFile] = useState(null);
  const [review, setReview] = useState(null);
  const navigate = useNavigate();

  const setPaperIdAndNavigate = (id) => {
    setPaperId(id);
    navigate("/processing");
  };

  const setReviewAndNavigate = (r) => {
    setReview(r);
    navigate("/result");
  };

  const resetApp = () => {
    setPaperId(null);
    setFile(null);
    setReview(null);
    navigate("/");
  };

  return (
    <Routes>
      <Route path="/" element={<UploadPage setPaperId={setPaperIdAndNavigate} file={file} setFile={setFile} />} />
      <Route path="/processing" element={<ProcessingPage paperId={paperId} setReview={setReviewAndNavigate} />} />
      <Route path="/result" element={<ResultPage review={review} resetApp={resetApp} />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}
