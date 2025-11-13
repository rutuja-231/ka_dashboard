import React, { useState, useEffect } from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./AttendanceOverview.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const AttendanceOverview = () => {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedTerritory, setSelectedTerritory] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [chartData, setChartData] = useState(null);
  const [lineData, setLineData] = useState(null);
  const [insights, setInsights] = useState({
    avgLogin: "-",
    avgDuration: "-",
    attendanceRate: "-",
    lateLogin: "-",
    earlyLogout: "-",
  });

  const regions = ["All", "NORTH", "SOUTH", "EAST", "WEST"];
  const territories = ["All", "AGRA", "MATHURA", "KHERAGARH"];

  // Dummy dataset (replace later with real data or Excel)
  const allData = {
    NORTH: {
      present: 12,
      absent: 3,
      avgLogin: "8:45 AM",
      avgDuration: "9.5 hrs",
      avgStartTime: 8.5,
      avgEndTime: 18.3,
      lateLogin: 2,
      earlyLogout: 1,
    },
    SOUTH: {
      present: 10,
      absent: 2,
      avgLogin: "8:50 AM",
      avgDuration: "9.2 hrs",
      avgStartTime: 8.7,
      avgEndTime: 17.9,
      lateLogin: 1,
      earlyLogout: 2,
    },
    EAST: {
      present: 8,
      absent: 1,
      avgLogin: "9:05 AM",
      avgDuration: "8.8 hrs",
      avgStartTime: 9.1,
      avgEndTime: 18.2,
      lateLogin: 3,
      earlyLogout: 2,
    },
    WEST: {
      present: 9,
      absent: 4,
      avgLogin: "8:40 AM",
      avgDuration: "9.6 hrs",
      avgStartTime: 8.4,
      avgEndTime: 18.0,
      lateLogin: 1,
      earlyLogout: 1,
    },
  };

  const fetchData = (region, territory) => {
    if (region === "All") {
      const regionsList = Object.keys(allData);
      const presentArr = regionsList.map((r) => allData[r].present);
      const absentArr = regionsList.map((r) => allData[r].absent);
      const startArr = regionsList.map((r) => allData[r].avgStartTime);
      const endArr = regionsList.map((r) => allData[r].avgEndTime);

      const totalPresent = presentArr.reduce((a, b) => a + b, 0);
      const totalAbsent = absentArr.reduce((a, b) => a + b, 0);
      const totalLate = regionsList.reduce((a, r) => a + allData[r].lateLogin, 0);
      const totalEarly = regionsList.reduce((a, r) => a + allData[r].earlyLogout, 0);
      const totalRecords = totalPresent + totalAbsent;

      const attendanceRate = ((totalPresent / totalRecords) * 100).toFixed(1) + "%";
      const lateRate = ((totalLate / totalRecords) * 100).toFixed(1) + "%";
      const earlyRate = ((totalEarly / totalRecords) * 100).toFixed(1) + "%";

      setChartData({
        labels: regionsList,
        datasets: [
          { label: "Present", data: presentArr, backgroundColor: "#4CAF50" },
          { label: "Absent", data: absentArr, backgroundColor: "#A5D6A7" },
        ],
      });

      setLineData({
        labels: regionsList,
        datasets: [
          {
            label: "Avg Start Time (hrs)",
            data: startArr,
            borderColor: "#66BB6A",
            backgroundColor: "rgba(102,187,106,0.3)",
            tension: 0.3,
          },
          {
            label: "Avg End Time (hrs)",
            data: endArr,
            borderColor: "#388E3C",
            backgroundColor: "rgba(56,142,60,0.3)",
            tension: 0.3,
          },
        ],
      });

      setInsights({
        avgLogin: "8:50 AM",
        avgDuration: "9.4 hrs",
        attendanceRate,
        lateLogin: lateRate,
        earlyLogout: earlyRate,
      });
    } else {
      const regionData = allData[region];
      const totalRecords = regionData.present + regionData.absent;
      const attendanceRate = ((regionData.present / totalRecords) * 100).toFixed(1) + "%";
      const lateRate = ((regionData.lateLogin / totalRecords) * 100).toFixed(1) + "%";
      const earlyRate = ((regionData.earlyLogout / totalRecords) * 100).toFixed(1) + "%";

      setChartData({
        labels: [region],
        datasets: [
          { label: "Present", data: [regionData.present], backgroundColor: "#4CAF50" },
          { label: "Absent", data: [regionData.absent], backgroundColor: "#A5D6A7" },
        ],
      });

      setLineData({
        labels: [region],
        datasets: [
          {
            label: "Avg Start Time (hrs)",
            data: [regionData.avgStartTime],
            borderColor: "#66BB6A",
            backgroundColor: "rgba(102,187,106,0.3)",
            tension: 0.3,
          },
          {
            label: "Avg End Time (hrs)",
            data: [regionData.avgEndTime],
            borderColor: "#388E3C",
            backgroundColor: "rgba(56,142,60,0.3)",
            tension: 0.3,
          },
        ],
      });

      setInsights({
        avgLogin: regionData.avgLogin,
        avgDuration: regionData.avgDuration,
        attendanceRate,
        lateLogin: lateRate,
        earlyLogout: earlyRate,
      });
    }
  };

  useEffect(() => {
    fetchData(selectedRegion, selectedTerritory);
  }, [selectedRegion, selectedTerritory, startDate, endDate]);

  return (
    <div className="attendance-container">
      <h2 className="page-title">Attendance Overview</h2>

      {/* Filters */}
      <div className="filters">
        <select value={selectedRegion} onChange={(e) => setSelectedRegion(e.target.value)}>
          {regions.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>

        <select value={selectedTerritory} onChange={(e) => setSelectedTerritory(e.target.value)}>
          {territories.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>

        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
      </div>

      {/* Insights */}
      <div className="insight-cards">
        <div className="insight-card">
          <h3>Average Login Time</h3>
          <p>{insights.avgLogin}</p>
        </div>
        <div className="insight-card">
          <h3>Average Working Duration</h3>
          <p>{insights.avgDuration}</p>
        </div>
        <div className="insight-card">
          <h3>Attendance Rate</h3>
          <p>{insights.attendanceRate}</p>
        </div>
        <div className="insight-card">
          <h3>Late Logins</h3>
          <p>{insights.lateLogin}</p>
        </div>
        <div className="insight-card">
          <h3>Early Logouts</h3>
          <p>{insights.earlyLogout}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-container">
        <div className="chart-card">
          <h4>KAs Present vs Absent per Region</h4>
          {chartData && chartData.labels ? <Bar data={chartData} /> : <p>Loading chart...</p>}
        </div>

        <div className="chart-card">
          <h4>Average Start & End Time per Region</h4>
          {lineData && lineData.labels ? <Line data={lineData} /> : <p>Loading chart...</p>}
        </div>
      </div>
    </div>
  );
};

export default AttendanceOverview;
