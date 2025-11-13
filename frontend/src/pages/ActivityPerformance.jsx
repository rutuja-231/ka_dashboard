import React, { useState, useEffect } from "react";
import { Bar, Line, Scatter, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./RegionTerritoryPerformance.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ActivityPerformance = () => {
  const [selectedZone, setSelectedZone] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });

  const zones = ["All", "NORTH", "SOUTH", "EAST", "WEST"];
  const regions = ["All", "AGRA", "MATHURA", "LUCKNOW", "KANPUR"];

  // Dummy Data
  const allData = {
    NORTH: [
      { id: "KA01", gtv1: 12, gtv2: 8, timeSpent: 6, activityCount: 15 },
      { id: "KA02", gtv1: 9, gtv2: 10, timeSpent: 4, activityCount: 12 },
      { id: "KA03", gtv1: 15, gtv2: 11, timeSpent: 7, activityCount: 18 },
    ],
    SOUTH: [
      { id: "KA04", gtv1: 11, gtv2: 7, timeSpent: 5, activityCount: 13 },
      { id: "KA05", gtv1: 14, gtv2: 9, timeSpent: 6, activityCount: 17 },
    ],
  };

  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    if (selectedZone === "All") {
      const combined = Object.values(allData).flat();
      setFilteredData(combined);
    } else {
      setFilteredData(allData[selectedZone] || []);
    }
  }, [selectedZone]);

  const stackedBarData = {
    labels: filteredData.map((d) => d.id),
    datasets: [
      {
        label: "GTV1 Village Count",
        data: filteredData.map((d) => d.gtv1),
        backgroundColor: "#66BB6A",
      },
      {
        label: "GTV2 Village Count",
        data: filteredData.map((d) => d.gtv2),
        backgroundColor: "#A5D6A7",
      },
    ],
  };

  const scatterData = {
    datasets: [
      {
        label: "KA Activity vs Time",
        data: filteredData.map((d) => ({
          x: d.activityCount,
          y: d.timeSpent,
        })),
        backgroundColor: "#43A047",
      },
    ],
  };

  const lineData = {
    labels: filteredData.map((d) => d.id),
    datasets: [
      {
        label: "Market Activity Count",
        data: filteredData.map((d) => d.activityCount),
        borderColor: "#2E7D32",
        backgroundColor: "rgba(46,125,50,0.3)",
        tension: 0.3,
      },
    ],
  };

  const pieData = {
    labels: ["GTV1", "GTV2"],
    datasets: [
      {
        data: [
          filteredData.reduce((sum, d) => sum + d.gtv1, 0),
          filteredData.reduce((sum, d) => sum + d.gtv2, 0),
        ],
        backgroundColor: ["#81C784", "#C8E6C9"],
      },
    ],
  };

  const avgActivities =
    filteredData.length > 0
      ? (filteredData.reduce((sum, d) => sum + d.activityCount, 0) /
          filteredData.length).toFixed(1)
      : 0;

  const inactiveKAs = filteredData.filter((d) => d.activityCount === 0);
  const topKAs = [...filteredData]
    .sort((a, b) => b.activityCount - a.activityCount)
    .slice(0, 3);

  return (
    <div className="activity-container">
      <h2 className="page-title">Activity Performance</h2>

      <div className="filters">
        <select value={selectedZone} onChange={(e) => setSelectedZone(e.target.value)}>
          {zones.map((z) => (
            <option key={z}>{z}</option>
          ))}
        </select>
        <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}>
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>

        <input
          type="date"
          value={dateRange.from}
          onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
        />
        <input
          type="date"
          value={dateRange.to}
          onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
        />
      </div>

      <div className="insight-cards">
        <div className="insight-card">
          <h3>Avg. Activities / Day</h3>
          <p>{avgActivities}</p>
        </div>
        <div className="insight-card">
          <h3>KAs with 0 Activity</h3>
          <p className={inactiveKAs.length > 0 ? "alert" : ""}>{inactiveKAs.length}</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h4>GTV1 + GTV2 Villages per KA</h4>
          <Bar data={stackedBarData} options={{ responsive: true, stacked: true }} />
        </div>

        <div className="chart-card">
          <h4>Time Spent vs Activity Count</h4>
          <Scatter data={scatterData} />
        </div>

        <div className="chart-card">
          <h4>Market Activity Trend</h4>
          <Line data={lineData} />
        </div>

        <div className="chart-card">
          <h4>GTV1 vs GTV2 Distribution</h4>
          <Pie data={pieData} />
        </div>
      </div>

      {/* ✅ Top 3 KA Table Styled Like Travel Analysis */}
      <div className="ka-details-box">
        <h4>Top 3 KAs by Activity Count</h4>
        <table className="ka-table">
          <thead>
            <tr>
              <th>KA ID</th>
              <th>Activities</th>
              <th>Time Spent (hrs)</th>
              <th>GTV1</th>
              <th>GTV2</th>
            </tr>
          </thead>
          <tbody>
            {topKAs.map((ka) => (
              <tr key={ka.id}>
                <td>{ka.id}</td>
                <td>{ka.activityCount}</td>
                <td>{ka.timeSpent}</td>
                <td>{ka.gtv1}</td>
                <td>{ka.gtv2}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityPerformance;
