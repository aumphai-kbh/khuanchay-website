import { useEffect, useState } from "react";

const IfcPage = () => {
  const [activeTab, setActiveTab] = useState("deposit");
  const [searchTerm, setSearchTerm] = useState("");

  const font = "'Inter', 'Segoe UI', sans-serif";
  const theme = {
    yellow: "#FFD700",
    dark: "#2D3436",
    gray: "#636E72",
    white: "#FFFFFF",
    bg: "#F9FAFB",
    border: "#EEEEEE",
  };

  const feeData = {
    deposit: [
      {
        id: 1,
        service: "Account Maintenance",
        fee: "Free",
        frequency: "Monthly",
        note: "For balances > $500",
      },
      {
        id: 2,
        service: "ATM Withdrawal (Internal)",
        fee: "Free",
        frequency: "Per Transaction",
        note: "Unlimited",
      },
      {
        id: 3,
        service: "International Wire Transfer",
        fee: "$25.00",
        frequency: "Per Transaction",
        note: "Plus FX margin",
      },
      {
        id: 4,
        service: "Paper Statement",
        fee: "$2.00",
        frequency: "Per Request",
        note: "E-statements are free",
      },
      {
        id: 5,
        service: "Dormant Account Fee",
        fee: "$5.00",
        frequency: "Monthly",
        note: "After 12 months inactivity",
      },
    ],
    credit: [
      {
        id: 101,
        service: "Annual Membership Fee",
        fee: "$99.00",
        frequency: "Yearly",
        note: "Waived first year",
      },
      {
        id: 102,
        service: "Late Payment Fee",
        fee: "$35.00",
        frequency: "Per Occurrence",
        note: "Applied after 3 days",
      },
      {
        id: 103,
        service: "Cash Advance Fee",
        fee: "3% or $10",
        frequency: "Per Transaction",
        note: "Whichever is greater",
      },
      {
        id: 104,
        service: "Foreign Transaction Fee",
        fee: "1.5%",
        frequency: "Per Transaction",
        note: "On non-USD purchases",
      },
      {
        id: 105,
        service: "Replacement Card",
        fee: "$15.00",
        frequency: "Per Request",
        note: "Standard delivery",
      },
    ],
  };

  const currentFees = feeData[activeTab].filter((item) =>
    item.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        fontFamily: font,
        minHeight: "100vh",
        background: theme.bg,
        color: theme.dark,
        padding: "60px 20px",
      }}
    >
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1
          style={{ fontSize: "32px", fontWeight: "800", marginBottom: "10px" }}
        >
          Internal Fee Charges (IFC)
        </h1>
        <p style={{ color: theme.gray }}>
          Official Schedule of Service Charges & Commissions
        </p>
      </header>

      {/* Tab Switcher */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "30px",
          gap: "10px",
        }}
      >
        <button
          onClick={() => setActiveTab("deposit")}
          style={{
            padding: "12px 25px",
            borderRadius: "25px",
            border: "none",
            cursor: "pointer",
            fontWeight: "700",
            background: activeTab === "deposit" ? theme.yellow : "#E0E0E0",
            color: theme.dark,
            transition: "0.3s",
          }}
        >
          💰 Deposit Fees
        </button>
        <button
          onClick={() => setActiveTab("credit")}
          style={{
            padding: "12px 25px",
            borderRadius: "25px",
            border: "none",
            cursor: "pointer",
            fontWeight: "700",
            background: activeTab === "credit" ? theme.yellow : "#E0E0E0",
            color: theme.dark,
            transition: "0.3s",
          }}
        >
          💳 Credit Fees
        </button>
      </div>

      {/* Search Box */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <input
          type="text"
          placeholder="Search for a specific service fee..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "500px",
            padding: "12px 20px",
            borderRadius: "10px",
            border: `1px solid ${theme.border}`,
            outline: "none",
            fontSize: "16px",
          }}
        />
      </div>

      {/* Fee Table */}
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: theme.white,
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
          border: `1px solid ${theme.border}`,
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ background: "#F1F1F1" }}>
              <th style={tableHeaderStyle}>Service / Transaction</th>
              <th style={tableHeaderStyle}>Fee Amount</th>
              <th style={tableHeaderStyle}>Frequency</th>
              <th style={tableHeaderStyle}>Remarks</th>
            </tr>
          </thead>
          <tbody>
            {currentFees.map((fee, index) => (
              <tr
                key={fee.id}
                style={{ borderBottom: `1px solid ${theme.border}` }}
              >
                <td style={tableCellStyle}>
                  <strong>{fee.service}</strong>
                </td>
                <td
                  style={{
                    ...tableCellStyle,
                    color: "#d63031",
                    fontWeight: "600",
                  }}
                >
                  {fee.fee}
                </td>
                <td style={tableCellStyle}>{fee.frequency}</td>
                <td
                  style={{
                    ...tableCellStyle,
                    fontSize: "13px",
                    color: theme.gray,
                  }}
                >
                  {fee.note}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {currentFees.length === 0 && (
          <div
            style={{ padding: "40px", textAlign: "center", color: theme.gray }}
          >
            No fees found matching your search.
          </div>
        )}
      </div>

      <footer
        style={{
          textAlign: "center",
          marginTop: "40px",
          fontSize: "12px",
          color: theme.gray,
        }}
      >
        * All fees are subject to change with 30 days prior notice. Last
        updated: October 2025.
      </footer>
    </div>
  );
};

// --- Helper Styles ---
const tableHeaderStyle = {
  padding: "18px 20px",
  fontSize: "14px",
  fontWeight: "700",
  color: "#2D3436",
};

const tableCellStyle = {
  padding: "18px 20px",
  fontSize: "14px",
};

export default IfcPage;
