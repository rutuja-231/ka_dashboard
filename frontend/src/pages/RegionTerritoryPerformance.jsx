import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ScatterChart,
  Scatter,
  ZAxis,
  CartesianGrid,
} from "recharts";
import "./RegionTerritoryPerformance.css"; // same folder

const RegionTerritoryPerformance = () => {
  const [selectedZone, setSelectedZone] = useState("All");

  // Dummy data
  const regionData = [
    { region: "North", activities: 120, avgAttendance: 92, avgKM: 110, avgActivityCount: 42 },
    { region: "South", activities: 95, avgAttendance: 87, avgKM: 125, avgActivityCount: 50 },
    { region: "East", activities: 80, avgAttendance: 75, avgKM: 90, avgActivityCount: 38 },
    { region: "West", activities: 105, avgAttendance: 89, avgKM: 100, avgActivityCount: 45 },
  ];

  const territoryData = [
    { territory: "T1", attendance: 90, km: 120, activities: 45, zone: "North" },
    { territory: "T2", attendance: 85, km: 100, activities: 50, zone: "North" },
    { territory: "T3", attendance: 70, km: 80, activities: 40, zone: "South" },
    { territory: "T4", attendance: 95, km: 150, activities: 60, zone: "South" },
    { territory: "T5", attendance: 60, km: 70, activities: 30, zone: "East" },
    { territory: "T6", attendance: 75, km: 90, activities: 35, zone: "East" },
  ];

  // Filter logic
  const filteredRegions =
    selectedZone === "All"
      ? regionData
      : regionData.filter((r) => r.region === selectedZone);

  const filteredTerritory =
    selectedZone === "All"
      ? territoryData
      : territoryData.filter((t) => t.zone === selectedZone);

  const COLORS = ["#66bb6a", "#81c784", "#a5d6a7", "#388e3c", "#2e7d32", "#1b5e20"];

  // Insights
  const totalActivities = filteredTerritory.reduce((a, b) => a + b.activities, 0);
  const avgAttendance =
    filteredTerritory.reduce((a, b) => a + b.attendance, 0) / filteredTerritory.length || 0;
  const avgKM =
    filteredTerritory.reduce((a, b) => a + b.km, 0) / filteredTerritory.length || 0;

  return (
    <div className="region-territory-container">
      <h2 className="page-title">🌍 Region & Territory Performance</h2>

      {/* Filters */}
      <div className="filters">
        <select value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}>
          <option value="All">All Zones</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="East">East</option>
          <option value="West">West</option>
        </select>
      </div>

      {/* ===== REGION PERFORMANCE ===== */}
      <h3 className="section-title">📌 Region Performance</h3>
      <div className="charts-grid">
        <div className="chart-card">
          <h4>Total Activities per Region</h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={filteredRegions}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="region" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="activities" fill="#66bb6a" barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Regional Comparison (Radar)</h4>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={filteredRegions}>
              <PolarGrid />
              <PolarAngleAxis dataKey="region" />
              <PolarRadiusAxis angle={30} domain={[0, 150]} />
              <Radar
                name="Avg Attendance"
                dataKey="avgAttendance"
                stroke="#388e3c"
                fill="#66bb6a"
                fillOpacity={0.6}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ===== TERRITORY PERFORMANCE ===== */}
      <h3 className="section-title">🗺️ Territory Performance</h3>

      {/* Insight Cards */}
      <div className="insight-cards">
        <div className="insight-card">
          <h3>Total Activities</h3>
          <p>{totalActivities}</p>
        </div>
        <div className="insight-card">
          <h3>Avg Attendance</h3>
          <p>{avgAttendance.toFixed(1)}%</p>
        </div>
        <div className="insight-card">
          <h3>Avg KM Travelled</h3>
          <p>{avgKM.toFixed(1)} km</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h4>Activities per Territory</h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={filteredTerritory} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="territory" type="category" />
              <Tooltip />
              <Bar dataKey="activities" fill="#81c784" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Attendance Share</h4>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={filteredTerritory}
                dataKey="attendance"
                nameKey="territory"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {filteredTerritory.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card" style={{ gridColumn: "1 / span 2" }}>
          <h4>Activities vs KM vs Attendance</h4>
          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="km" name="KM" />
              <YAxis dataKey="activities" name="Activities" />
              <ZAxis dataKey="attendance" range={[60, 400]} name="Attendance" />
              <Tooltip cursor={{ strokeDasharray: "3 3" }} />
              <Scatter data={filteredTerritory} fill="#2e7d32" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default RegionTerritoryPerformance;
