"use client";
import React, { useState } from "react";
import { Chart } from "react-google-charts";
import api from "../services/api";


export default function PlayedVsWon() {
  const [season, setSeason] = useState("");
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async () => {
    if (!season) {
      setError("Please select a year between 2008 and 2017");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/matches-played-vs-won/", { year: season }); 
      const json = response.data;
      if (json.status === "success" && json.data.length > 0) {
        const formattedData = [["Team", "Matches Played", "Matches Won"]];
        json.data.forEach((item) => {
          formattedData.push([item.team, item.matches_played, item.matches_won]);
        });
        setChartData(formattedData);
      } else {
        setError("No data available for this season.");
        setChartData([]);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch data from API.");
    }

    setLoading(false);
  };

  const containerStyle = {
    marginLeft: "100px",
    padding: "40px",
  };

  const dropdownStyle = {
    width: "420px",
    padding: "12px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  };

  const buttonStyle = {
    padding: "12px 28px",
    fontSize: "16px",
    backgroundColor: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    marginLeft: "12px",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "40px",
    color: "#1e293b",
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Matches Played vs Won</h2>

      <div style={{ marginBottom: "40px" }}>
        <label style={{ fontSize: "18px", fontWeight: "600", marginRight: "10px" }}>
          Select a Year (2008–2017):
        </label>

        <select
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          style={dropdownStyle}
        >
          <option value="">Select Year</option>
          {[...Array(10)].map((_, i) => {
            const year = 2008 + i;
            return (
              <option key={year} value={year}>
                {year}
              </option>
            );
          })}
        </select>

        <button style={buttonStyle} onClick={handleFetch}>
          Fetch Data
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && chartData.length > 1 && (
        <Chart
          chartType="ColumnChart"
          width="100%"
          height="450px"
          data={chartData}
          options={{
            title: `Matches Played vs Won (${season})`,
            chartArea: { width: "70%" },
            hAxis: { title: "Teams" },
            vAxis: { title: "Matches Count" },
            legend: { position: "bottom" },
            colors: ["#2563eb", "#22c55e"],
          }}
        />
      )}
    </div>
  );
}
