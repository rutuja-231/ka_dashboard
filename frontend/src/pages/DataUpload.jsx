import React from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";
import "./DataUpload.css";

const DataUpload = () => {
  const { uploadedFile, setUploadedFile } = useData();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.name.endsWith(".xlsx")) {
      setUploadedFile({ name: file.name }); // ✅ store as object, consistent with JSON format
    } else {
      alert("Please upload a valid Excel (.xlsx) file");
    }
  };

  const handleShowInsights = () => {
    navigate("/attendance");
  };

  return (
    <div className="upload-page">
      <div className="upload-card">
        <h2>📊 Upload Excel Data</h2>
        {!uploadedFile ? (
          <>
            <p>Please upload the Excel file to load performance data.</p>
            <label className="upload-btn">
              Choose File
              <input type="file" accept=".xlsx" onChange={handleFileChange} hidden />
            </label>
          </>
        ) : (
          <>
            <p className="file-name">✅ {uploadedFile.name} already uploaded</p>
            <button className="show-btn" onClick={handleShowInsights}>
              Show Insights →
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default DataUpload;
