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
import "./TravelAnalysis.css";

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

const allTravelData = {
  NORTH: { kmKA: 82, kmSys: 69, duration: 9.4 },
  SOUTH: { kmKA: 74, kmSys: 70, duration: 8.9 },
  EAST: { kmKA: 63, kmSys: 61, duration: 8.5 },
  WEST: { kmKA: 91, kmSys: 87, duration: 9.7 },
};

const kaDetails = [
  { name: "Ravi Sharma", code: "KA001", mobile: "9876543210", km: 91 },
  { name: "Amit Singh", code: "KA002", mobile: "9823456789", km: 82 },
  { name: "Neha Verma", code: "KA003", mobile: "9812345678", km: 78 },
  { name: "Rajesh Kumar", code: "KA004", mobile: "9898765432", km: 74 },
  { name: "Sonal Gupta", code: "KA005", mobile: "9765432189", km: 70 },
  { name: "Vikas Yadav", code: "KA006", mobile: "9754321987", km: 65 },
  { name: "Priya Patel", code: "KA007", mobile: "9743219876", km: 60 },
];

const TravelAnalysis = () => {
  const [selectedZone, setSelectedZone] = useState("All");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  const [insights, setInsights] = useState({
    avgKmKA: "-",
    avgKmSystem: "-",
    accuracyDiff: "-",
    avgTravelDuration: "-",
  });
  const [barData, setBarData] = useState(null);
  const [lineData, setLineData] = useState(null);
  const [avgKmData, setAvgKmData] = useState(null);
  const [topKAs, setTopKAs] = useState([]);

  const zones = ["All", "NORTH", "SOUTH", "EAST", "WEST"];
  const regions = ["All", "AGRA", "MATHURA", "KHERAGARH", "LUCKNOW"];

  useEffect(() => {
    const fetchData = (zone, region) => {
      if (zone === "All") {
        const zoneLabels = Object.keys(allTravelData);
        const kmKAValues = zoneLabels.map((z) => allTravelData[z].kmKA);
        const kmSysValues = zoneLabels.map((z) => allTravelData[z].kmSys);
        const durations = zoneLabels.map((z) => allTravelData[z].duration);
        const avgKM = zoneLabels.map(
          (z) => (allTravelData[z].kmKA + allTravelData[z].kmSys) / 2
        );

        setBarData({
          labels: zoneLabels,
          datasets: [
            { label: "KM by KA", data: kmKAValues, backgroundColor: "#66BB6A" },
            { label: "KM by System", data: kmSysValues, backgroundColor: "#A5D6A7" },
          ],
        });

        setLineData({
          labels: zoneLabels,
          datasets: [
            {
              label: "Avg Travel Duration (hrs)",
              data: durations,
              borderColor: "#43A047",
              backgroundColor: "rgba(67,160,71,0.3)",
              tension: 0.3,
            },
          ],
        });

        setAvgKmData({
          labels: zoneLabels,
          datasets: [
            {
              label: "Avg KM Travelled",
              data: avgKM,
              backgroundColor: "#81C784",
            },
          ],
        });

        setInsights({
          avgKmKA: "77.5 KM",
          avgKmSystem: "71.75 KM",
          accuracyDiff: "7.4%",
          avgTravelDuration: "9.1 hrs",
        });
      } else {
        const zoneData = allTravelData[zone];
        setBarData({
          labels: [zone],
          datasets: [
            { label: "KM by KA", data: [zoneData.kmKA], backgroundColor: "#66BB6A" },
            { label: "KM by System", data: [zoneData.kmSys], backgroundColor: "#A5D6A7" },
          ],
        });

        setLineData({
          labels: [zone],
          datasets: [
            {
              label: "Avg Travel Duration (hrs)",
              data: [zoneData.duration],
              borderColor: "#43A047",
              backgroundColor: "rgba(67,160,71,0.3)",
              tension: 0.3,
            },
          ],
        });

        setAvgKmData({
          labels: [zone],
          datasets: [
            {
              label: "Avg KM Travelled",
              data: [(zoneData.kmKA + zoneData.kmSys) / 2],
              backgroundColor: "#81C784",
            },
          ],
        });

        const diff = Math.abs(zoneData.kmKA - zoneData.kmSys);
        const acc = ((diff / zoneData.kmKA) * 100).toFixed(1);

        setInsights({
          avgKmKA: `${zoneData.kmKA} KM`,
          avgKmSystem: `${zoneData.kmSys} KM`,
          accuracyDiff: `${acc}%`,
          avgTravelDuration: `${zoneData.duration} hrs`,
        });
      }

      const top5 = [...kaDetails].sort((a, b) => b.km - a.km).slice(0, 5);
      setTopKAs(top5);
    };

    fetchData(selectedZone, selectedRegion);
  }, [selectedZone, selectedRegion, dateRange]); // ✅ FIXED: removed fetchData dependency

  return (
    <div className="travel-container">
      <h2 className="page-title">Travel Analysis</h2>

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
          <h3>Average KM by KA</h3>
          <p>{insights.avgKmKA}</p>
        </div>
        <div className="insight-card">
          <h3>Average KM by System</h3>
          <p>{insights.avgKmSystem}</p>
        </div>
        <div className="insight-card">
          <h3>Accuracy Difference</h3>
          <p>{insights.accuracyDiff}</p>
        </div>
        <div className="insight-card">
          <h3>Average Travel Duration</h3>
          <p>{insights.avgTravelDuration}</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h4>KM by KA vs KM by System (per Region)</h4>
          {barData && barData.labels ? <Bar data={barData} /> : <p>Loading chart...</p>}
        </div>

        <div className="chart-card">
          <h4>Average Travel Duration Trend</h4>
          {lineData && lineData.labels ? <Line data={lineData} /> : <p>Loading chart...</p>}
        </div>

        <div className="chart-card">
          <h4>Average KM Travelled</h4>
          {avgKmData && avgKmData.labels ? <Bar data={avgKmData} /> : <p>Loading chart...</p>}
        </div>
      </div>

      <div className="ka-details-box">
        <h4>Top 5 KAs by Distance Travelled</h4>
        <table className="ka-table">
          <thead>
            <tr>
              <th>KA Name</th>
              <th>KA Code</th>
              <th>Mobile Number</th>
              <th>Total KM</th>
            </tr>
          </thead>
          <tbody>
            {topKAs.map((ka, index) => (
              <tr key={index}>
                <td>{ka.name}</td>
                <td>{ka.code}</td>
                <td>{ka.mobile}</td>
                <td>{ka.km}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TravelAnalysis;
