"use client";

import React, { useState } from "react";
import "./globals.css";
import MatchesPlayedChart from "./components/MatchesPlayedChart";
import MatchesWonChart from "./components/MatchesWonChart";
import ExtraRuns from "./components/ExtraRuns";
import TopBowlers from "./components/TopBowlers";
import PlayedVsWon from "./components/PlayedVsWon";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const renderContent = () => {
    switch (activePage) {
      case "home":
        return (
          <div className="charts-container">
            <div className="chart-card">
              <MatchesPlayedChart />
            </div>
            <div className="chart-card">
              <MatchesWonChart />
            </div>
          </div>
        );
      case "extra":
        return <ExtraRuns />;
      case "bowlers":
        return <TopBowlers />;
      case "playedvswon":
        return <PlayedVsWon />;
      default:
        return <div>Select an option from the sidebar</div>;
    }
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>IPL Dashboard</h2>
        <ul>
          <li onClick={() => setActivePage("home")}>Overview</li>
          <li onClick={() => setActivePage("extra")}>Extra Runs</li>
          <li onClick={() => setActivePage("bowlers")}>Top Bowlers</li>
          <li onClick={() => setActivePage("playedvswon")}>Played vs Won</li>
        </ul>
      </aside>
      <nav className="navbar">
        <span className="toggle-btn" onClick={toggleSidebar}>
          ☰
        </span>
        <h1>IPL Analytics Dashboard</h1>
      </nav>
      <main className="main-content">{renderContent()}</main>
    </div>
  );
}
