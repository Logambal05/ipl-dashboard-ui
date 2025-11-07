"use client";
import { useEffect, useState } from "react";
import { Chart } from "react-google-charts";
import api from "../services/api";

export default function MatchesWonChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/matches-won-by-team/")
      .then((res) => {
        const raw = res.data.data;
        const seasons = [...new Set(raw.map((item) => item.season))].sort();
        const teams = [...new Set(raw.map((item) => item.winner).filter(Boolean))];

        const chartData = [
          ["Season", ...teams],
          ...seasons.map((season) => {
            const seasonData = raw.filter((r) => r.season === season);
            return [
              String(season),
              ...teams.map(
                (team) =>
                  seasonData.find((r) => r.winner === team)?.matches_won || 0
              ),
            ];
          }),
        ];

        setData(chartData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching matches-won data:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="chart-loading">Loading chart...</p>;
  if (error) return <p className="chart-error">Error: {error}</p>;

  const options = {
    title: "Matches Won by Each Team (Per Season)",
    backgroundColor: "transparent",
    legend: { position: "bottom", textStyle: { color: "#333", fontSize: 12 } },
    hAxis: { title: "Season", titleTextStyle: { color: "#333" } },
    vAxis: { title: "Matches Won", minValue: 0 },
    chartArea: { width: "85%", height: "70%" },
    isStacked: true,
  };

  return (
    <div className="chart-card">
      <h2 className="chart-title">Matches Won by Teams</h2>
      <Chart
        chartType="ColumnChart"
        width="100%"
        height="500px"
        data={data}
        options={options}
      />
    </div>
  );
}
