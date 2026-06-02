"use client";

import React, { useState } from "react";
import PreMarketIntelPage from "../market/pre-market/page";
import PostMarketIntelPage from "../market/post-market/page";
import "./MarketReportsPage.css";

export default function MarketReportsPage() {
  const [activeTab, setActiveTab] = useState("pre-market");

  return (
    <div className="reports-page">
      <div className="reports-page__header" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "16px", marginBottom: "32px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "24px" }}>
        <h2>Market Reports Hub</h2>
        <div className="reports-toggle" style={{ margin: 0 }}>
          <button 
            className={`toggle-btn ${activeTab === "pre-market" ? "active" : ""}`} 
            onClick={() => setActiveTab("pre-market")}
          >
            <span>Pre-Market Intel</span>
          </button>
          <button 
            className={`toggle-btn ${activeTab === "post-market" ? "active" : ""}`} 
            onClick={() => setActiveTab("post-market")}
          >
            <span>Post-Market Intel</span>
          </button>
        </div>
      </div>

      <div className="reports-content-wrapper">
        {activeTab === "pre-market" ? (
          <PreMarketIntelPage />
        ) : (
          <PostMarketIntelPage />
        )}
      </div>
    </div>
  );
}
