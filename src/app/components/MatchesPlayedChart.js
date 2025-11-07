"use client";
import { useEffect, useState } from "react";
import api from "../services/api";
import ChartCard from "./ChartCard";

export default function MatchesPlayedChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    api.get("/matches-per-year/")
      .then((res) => setData(res.data.data))
      .catch(console.error);
  }, []);

  const chartData = [
    ["Season", "Matches Played"],
    ...data.map((item) => [String(item.season), item.matches_played]),
  ];

  return (
    <ChartCard
      title="Matches Played Per Year"
      chartType="ColumnChart"
      data={chartData}
      options={{
        backgroundColor: "transparent",
        chartArea: { width: "90%", height: "75%" },
        legend: { position: "bottom" },
        hAxis: { title: "Season" },
        vAxis: { title: "Matches" },
      }}
    />
  );
}
