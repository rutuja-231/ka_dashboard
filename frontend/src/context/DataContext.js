import React, { createContext, useState, useContext, useEffect } from "react";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  // ✅ Initialize from localStorage
  const [uploadedFile, setUploadedFile] = useState(() => {
    const stored = localStorage.getItem("uploadedFile");
    return stored ? JSON.parse(stored) : null;
  });

  // ✅ Keep localStorage in sync
  useEffect(() => {
    if (uploadedFile) {
      localStorage.setItem("uploadedFile", JSON.stringify(uploadedFile));
    } else {
      localStorage.removeItem("uploadedFile");
    }
  }, [uploadedFile]);

  return (
    <DataContext.Provider value={{ uploadedFile, setUploadedFile }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
