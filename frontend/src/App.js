import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

import DataUpload from "./pages/DataUpload";
import AttendanceOverview from "./pages/AttendanceOverview";
import ActivityPerformance from "./pages/ActivityPerformance";
import TravelAnalysis from "./pages/TravelAnalysis";
import RegionTerritoryPerformance from "./pages/RegionTerritoryPerformance";

import { DataProvider } from "./context/DataContext";

import "./App.css";

const AppContent = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === "/";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<DataUpload />} />
        <Route path="/attendance" element={<AttendanceOverview />} />
        <Route path="/activity" element={<ActivityPerformance />} />
        <Route path="/travel" element={<TravelAnalysis />} />
        <Route path="/region" element={<RegionTerritoryPerformance />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <DataProvider>
      <Router>
        <AppContent />
      </Router>
    </DataProvider>
  );
}

export default App;

