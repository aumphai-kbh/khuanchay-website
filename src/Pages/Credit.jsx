import React, { useState } from "react";

const CreditManagementPage = () => {
  const [search, setSearch] = useState("");

  const theme = {
    gold: "#FFD700",
    dark: "#0F172A",
    card: "rgba(30, 41, 59, 0.7)",
    border: "rgba(255, 215, 0, 0.15)",
    textSecondary: "#94A3B8",
    danger: "#FF4757",
    success: "#4ADE80",
    pending: "#FB923C", // Orange for pending
  };

  // Real-world credit facility registry with full lifecycle statuses
  const facilityRegistry = [
    {
      id: "L-2026-991",
      title: "Home Mortgage",
      total: "250,000",
      balance: "185,400",
      rate: "5.2%",
      nextPay: "Feb 15, 2026",
      status: "Active",
    },
    {
      id: "L-2026-442",
      title: "Auto Finance",
      total: "35,000",
      balance: "12,200",
      rate: "4.5%",
      nextPay: "Jan 28, 2026",
      status: "Active",
    },
    {
      id: "L-2026-003",
      title: "SME Expansion",
      total: "100,000",
      balance: "100,000",
      rate: "7.0%",
      nextPay: "Reviewing",
      status: "Pending",
    },
    {
      id: "L-2025-112",
      title: "Personal Loan",
      total: "15,000",
      balance: "0.00",
      rate: "9.5%",
      nextPay: "Completed",
      status: "Closed",
    },
  ];

  const filteredLoans = facilityRegistry.filter(
    (l) =>
      l.id.toLowerCase().includes(search.toLowerCase()) ||
      l.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `radial-gradient(circle at top right, #1E293B, ${theme.dark})`,
        color: "#F8FAFC",
        fontFamily: "'Inter', sans-serif",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* HEADER AREA */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "40px",
          }}
        >
          <div>
            <h1 style={{ fontSize: "2.2rem", fontWeight: "800", margin: 0 }}>
              Credit Facilities
            </h1>
            <p style={{ color: theme.textSecondary }}>
              Monitor loan performance and application statuses
            </p>
          </div>
          <div style={{ display: "flex", gap: "15px" }}>
            <button style={outlineBtnStyle(theme)}>
              Download Credit Report
            </button>
            <button style={applyBtnStyle(theme)}>
              + Add New Credit Account
            </button>
          </div>
        </header>

        {/* FACILITY REGISTRY TABLE */}
        <div style={tableContainer(theme)}>
          <div
            style={{
              padding: "20px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: `1px solid ${theme.border}`,
            }}
          >
            <h3 style={{ margin: 0, fontSize: "1.1rem" }}>
              Master Credit Ledger
            </h3>
            <input
              type="text"
              placeholder="Filter by ID or Product..."
              style={searchField}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr
                style={{
                  textAlign: "left",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <th style={thStyle}>Facility ID</th>
                <th style={thStyle}>Product</th>
                <th style={thStyle}>Interest</th>
                <th style={thStyle}>Principal vs. Balance</th>
                <th style={thStyle}>Next Payment</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredLoans.map((loan, idx) => (
                <tr
                  key={idx}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <td style={tdStyle}>
                    <strong>{loan.id}</strong>
                  </td>
                  <td style={tdStyle}>{loan.title}</td>
                  <td style={tdStyle}>
                    <span style={{ color: theme.gold }}>{loan.rate}</span>
                  </td>
                  <td style={tdStyle}>
                    <div style={{ fontSize: "0.9rem" }}>${loan.total}</div>
                    <div
                      style={{
                        fontSize: "0.8rem",
                        color:
                          loan.balance === "0.00"
                            ? theme.success
                            : theme.danger,
                      }}
                    >
                      {loan.balance === "0.00"
                        ? "Settled"
                        : `Rem: $${loan.balance}`}
                    </div>
                  </td>
                  <td style={tdStyle}>{loan.nextPay}</td>
                  <td style={tdStyle}>
                    <span style={statusChip(loan.status, theme)}>
                      {loan.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CREDIT LIFECYCLE INFO */}
        <div style={{ marginTop: "40px" }}></div>
      </div>
    </div>
  );
};

// --- STYLES ---
const applyBtnStyle = (theme) => ({
  background: theme.gold,
  color: theme.dark,
  padding: "14px 28px",
  borderRadius: "12px",
  border: "none",
  fontWeight: "800",
  cursor: "pointer",
  transition: "0.2s",
  boxShadow: "0 8px 20px rgba(255, 215, 0, 0.2)",
});

const outlineBtnStyle = (theme) => ({
  background: "transparent",
  color: "#fff",
  padding: "14px 28px",
  borderRadius: "12px",
  border: "1px solid rgba(255,255,255,0.2)",
  fontWeight: "600",
  cursor: "pointer",
});

const tableContainer = (theme) => ({
  background: theme.card,
  borderRadius: "20px",
  border: `1px solid ${theme.border}`,
  overflow: "hidden",
});

const searchField = {
  padding: "10px 15px",
  borderRadius: "8px",
  background: "#0F172A",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
  outline: "none",
  width: "250px",
};

const thStyle = {
  padding: "15px 20px",
  fontSize: "0.8rem",
  color: "#94A3B8",
  textTransform: "uppercase",
  letterSpacing: "1px",
};
const tdStyle = { padding: "18px 20px", fontSize: "0.95rem" };

const statusChip = (status, theme) => {
  let color = theme.success;
  let bg = "rgba(74, 222, 128, 0.1)";

  if (status === "Pending") {
    color = theme.pending;
    bg = "rgba(251, 146, 60, 0.1)";
  } else if (status === "Closed") {
    color = theme.textSecondary;
    bg = "rgba(148, 163, 184, 0.1)";
  }

  return {
    padding: "6px 12px",
    borderRadius: "8px",
    fontSize: "0.75rem",
    fontWeight: "800",
    textTransform: "uppercase",
    background: bg,
    color: color,
    border: `1px solid ${color}44`,
  };
};

export default CreditManagementPage;
