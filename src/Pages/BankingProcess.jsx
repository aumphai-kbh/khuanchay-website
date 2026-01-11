import React, { useState } from "react";

const BankingOperationsDashboard = () => {
  const [isBankOpen, setIsBankOpen] = useState(true);
  const [systemDate, setSystemDate] = useState("2026-01-10");

  const theme = {
    yellow: "#FFD700",
    dark: "#2D3436",
    gray: "#636E72",
    bg: "#F4F7F9",
    white: "#FFFFFF",
    success: "#27ae60",
    danger: "#d63031",
    border: "#E1E4E8",
  };

  const operationalStats = [
    { label: "Branch Connectivity", value: "98.5%", status: "Stable" },
    { label: "Vault Status", value: "Secured", status: "Verified" },
    { label: "Pending Batches", value: "12", status: "Processing" },
    { label: "Network Latency", value: "45ms", status: "Good" },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        color: theme.dark,
        fontFamily: "'Inter', sans-serif",
        padding: "40px 20px",
      }}
    >
      {/* 1. TOP STATUS DASHBOARD */}
      <section style={{ maxWidth: "1100px", margin: "0 auto 30px" }}>
        <div
          style={{
            background: theme.white,
            borderRadius: "20px",
            padding: "30px",
            border: `1px solid ${theme.border}`,
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          {/* Main Toggle Status */}
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: isBankOpen ? "#e8f5e9" : "#ffebee",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "32px",
                border: `4px solid ${
                  isBankOpen ? theme.success : theme.danger
                }`,
              }}
            >
              {isBankOpen ? "🔓" : "🔒"}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: "24px" }}>
                Bank Status:{" "}
                <span
                  style={{ color: isBankOpen ? theme.success : theme.danger }}
                >
                  {isBankOpen ? "OPENED" : "CLOSED"}
                </span>
              </h2>
              <p style={{ margin: "5px 0 0", color: theme.gray }}>
                Core Banking System (CBS) is currently operational
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={() => setIsBankOpen(true)}
              style={toggleButtonStyle(true, isBankOpen === true, theme)}
            >
              Open Bank
            </button>
            <button
              onClick={() => setIsBankOpen(false)}
              style={toggleButtonStyle(false, isBankOpen === false, theme)}
            >
              Close Bank
            </button>
          </div>
        </div>
      </section>

      {/* 2. OPERATIONAL ANALYTICS */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {operationalStats.map((stat, i) => (
          <div
            key={i}
            style={{
              background: theme.white,
              padding: "20px",
              borderRadius: "15px",
              border: `1px solid ${theme.border}`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "12px",
                color: theme.gray,
                fontWeight: "700",
                textTransform: "uppercase",
                marginBottom: "5px",
              }}
            >
              {stat.label}
            </div>
            <div style={{ fontSize: "20px", fontWeight: "800" }}>
              {stat.value}
            </div>
            <div
              style={{
                fontSize: "11px",
                color: theme.success,
                marginTop: "5px",
              }}
            >
              ● {stat.status}
            </div>
          </div>
        ))}
      </section>

      {/* 3. PERIOD PROCESSES (EOD, EOM, EOY) */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "30px",
        }}
      >
        <h3 style={{ margin: "0", fontSize: "1.2rem", color: theme.gray }}>
          Lifecycle Management
        </h3>
        {[
          { id: "EOD", title: "Daily Cycle (EOD)", icon: "☀️" },
          { id: "EOM", title: "Monthly Cycle (EOM)", icon: "📅" },
          { id: "EOY", title: "Annual Cycle (EOY)", icon: "🏆" },
        ].map((cycle) => (
          <div
            key={cycle.id}
            style={{
              background: theme.white,
              borderRadius: "15px",
              border: `1px solid ${theme.border}`,
              display: "flex",
              alignItems: "center",
              padding: "20px 30px",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              <span style={{ fontSize: "24px" }}>{cycle.icon}</span>
              <div>
                <h4 style={{ margin: 0 }}>{cycle.title}</h4>
                <small style={{ color: theme.gray }}>
                  Last run: {systemDate}
                </small>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button style={miniButtonStyle}>Open {cycle.id}</button>
              <button style={{ ...miniButtonStyle, background: theme.yellow }}>
                Close {cycle.id}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- HELPER STYLES ---

const toggleButtonStyle = (isOpenAction, isActive, theme) => ({
  padding: "12px 24px",
  borderRadius: "10px",
  border: "none",
  fontWeight: "800",
  cursor: "pointer",
  background: isActive
    ? isOpenAction
      ? theme.success
      : theme.danger
    : "#e0e0e0",
  color: isActive ? "#fff" : theme.gray,
  boxShadow: isActive ? "0 4px 12px rgba(0,0,0,0.15)" : "none",
  transition: "all 0.3s ease",
});

const miniButtonStyle = {
  padding: "8px 16px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  background: "#fff",
  fontSize: "12px",
  fontWeight: "700",
  cursor: "pointer",
};

export default BankingOperationsDashboard;
