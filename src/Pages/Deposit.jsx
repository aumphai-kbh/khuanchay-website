import React, { useState } from "react";

const DepositListPage = () => {
  const [search, setSearch] = useState("");

  const theme = {
    gold: "#FFD700",
    dark: "#0F172A",
    card: "rgba(30, 41, 59, 0.7)",
    border: "rgba(255, 215, 0, 0.15)",
    textSecondary: "#94A3B8",
  };

  const depositAccounts = [
    {
      id: "SAV-100458",
      name: "General Savings",
      balance: "12,450.00",
      rate: "1.5%",
      date: "2024-05-12",
      status: "Active",
    },
    {
      id: "FIX-992100",
      name: "12-Month Fixed",
      balance: "50,000.00",
      rate: "4.8%",
      date: "2025-01-10",
      status: "Locked",
    },
    {
      id: "CUR-445821",
      name: "Current Business",
      balance: "8,320.50",
      rate: "0.0%",
      date: "2023-11-20",
      status: "Active",
    },
    {
      id: "SAV-332155",
      name: "Emergency Fund",
      balance: "3,100.00",
      rate: "1.2%",
      date: "2024-08-15",
      status: "Active",
    },
    {
      id: "FIX-884210",
      name: "Retirement Term",
      balance: "120,000.00",
      rate: "5.2%",
      date: "2024-12-01",
      status: "Locked",
    },
  ];

  const filteredAccounts = depositAccounts.filter(
    (acc) =>
      acc.id.toLowerCase().includes(search.toLowerCase()) ||
      acc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${theme.dark} 0%, #1e293b 100%)`,
        color: "#F8FAFC",
        fontFamily: "'Inter', sans-serif",
        padding: "40px 20px",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* TOP BAR */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <h2 style={{ fontSize: "1.8rem", fontWeight: "800", margin: 0 }}>
            Deposit Account Registry
          </h2>
          <button style={createBtnStyle(theme)}>+ New Account</button>
        </div>

        {/* SUMMARY WIDGETS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div style={miniStat(theme)}>
            <small style={{ color: theme.gold }}>TOTAL DEPOSIT BALANCE</small>
            <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>
              $193,870.50
            </div>
          </div>
          <div style={miniStat(theme)}>
            <small style={{ color: theme.gold }}>ACTIVE ACCOUNTS</small>
            <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>03</div>
          </div>
          <div style={miniStat(theme)}>
            <small style={{ color: theme.gold }}>LOCKED / TERM ASSETS</small>
            <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>
              $170,000.00
            </div>
          </div>
        </div>

        {/* SEARCH & LIST TABLE */}
        <div style={tableContainer(theme)}>
          <div
            style={{
              padding: "20px",
              borderBottom: `1px solid ${theme.border}`,
            }}
          >
            <input
              type="text"
              placeholder="Search account ID or name..."
              style={searchField}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr
                style={{
                  textAlign: "left",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <th style={thStyle}>Account ID</th>
                <th style={thStyle}>Account Name</th>
                <th style={thStyle}>Interest Rate</th>
                <th style={thStyle}>Opened Date</th>
                <th style={thStyle}>Balance (USD)</th>
                <th style={thStyle}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredAccounts.map((acc, idx) => (
                <tr
                  key={idx}
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                >
                  <td style={tdStyle}>
                    <strong>{acc.id}</strong>
                  </td>
                  <td style={tdStyle}>{acc.name}</td>
                  <td style={tdStyle}>
                    <span style={{ color: theme.gold }}>{acc.rate}</span>
                  </td>
                  <td style={tdStyle}>{acc.date}</td>
                  <td style={{ ...tdStyle, fontWeight: "700" }}>
                    {acc.balance}
                  </td>
                  <td style={tdStyle}>
                    <span style={statusChip(acc.status)}>{acc.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredAccounts.length === 0 && (
            <div
              style={{
                padding: "40px",
                textAlign: "center",
                color: theme.textSecondary,
              }}
            >
              No matching accounts found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- STYLES ---
const createBtnStyle = (theme) => ({
  background: theme.gold,
  color: theme.dark,
  padding: "12px 24px",
  borderRadius: "8px",
  border: "none",
  fontWeight: "700",
  cursor: "pointer",
});

const miniStat = (theme) => ({
  background: theme.card,
  padding: "20px",
  borderRadius: "12px",
  border: `1px solid ${theme.border}`,
});

const tableContainer = (theme) => ({
  background: theme.card,
  borderRadius: "16px",
  border: `1px solid ${theme.border}`,
  overflow: "hidden",
});

const searchField = {
  width: "300px",
  padding: "10px 15px",
  borderRadius: "8px",
  background: "#0F172A",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#fff",
  outline: "none",
};

const thStyle = {
  padding: "15px 20px",
  fontSize: "0.85rem",
  color: "#94A3B8",
  textTransform: "uppercase",
};
const tdStyle = { padding: "18px 20px", fontSize: "0.95rem" };

const statusChip = (status) => ({
  padding: "4px 10px",
  borderRadius: "6px",
  fontSize: "0.75rem",
  fontWeight: "700",
  background:
    status === "Active" ? "rgba(34, 197, 94, 0.15)" : "rgba(255, 215, 0, 0.15)",
  color: status === "Active" ? "#4ADE80" : "#FFD700",
});

export default DepositListPage;
