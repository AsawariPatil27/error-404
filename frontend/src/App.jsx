import React, { useState } from "react";

import UploadPage from "./pages/UploadPage";
import ProcessingPage from "./pages/ProcessingPage";
import ResultPage from "./pages/ResultPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("upload");
  const [paperId, setPaperId] = useState(null);
  const [review, setReview] = useState(null);
  const [file, setFile] = useState(null);

  const resetApp = () => {
    setPaperId(null);
    setReview(null);
    setFile(null);
    setCurrentPage("upload");
  };

  return (
    <>
      {currentPage === "upload" && (
        <UploadPage
          setPaperId={setPaperId}
          setCurrentPage={setCurrentPage}
          file={file}
          setFile={setFile}
        />
      )}

      {currentPage === "processing" && (
        <ProcessingPage
          paperId={paperId}
          setReview={setReview}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === "result" && (
        <ResultPage review={review} resetApp={resetApp} />
      )}
    </>
  );
}
