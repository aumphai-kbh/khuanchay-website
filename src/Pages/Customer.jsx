import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const CustomerDirectory = () => {
  const API = "https://jsonplaceholder.typicode.com/users";
  const [customers, setCustomers] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState("");

  const theme = {
    yellow: "#FFD700",
    dark: "#1E293B",
    slate: "#64748B",
    bg: "#F8FAFC",
    white: "#FFFFFF",
    border: "#E2E8F0",
    success: "#10B981",
  };

  // 1. Fetch Data from API
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        setIsLoading(true);
        setIsError("");
        const response = await fetch(API);
        const data = await response.json();

        // Transform API data to fit Banking Directory format
        const formattedData = data.map((user) => ({
          id: `CIF-2026-0${user.id}`, // Custom CIF format
          name: user.name,
          contact: user.phone,
          email: user.email.toLowerCase(),
          address: `${user.address.suite}, ${user.address.street}, ${user.address.city}`,
          // Assign random types for visual variety
          type: ["Retail", "Corporate", "SME"][user.id % 3],
        }));

        setCustomers(formattedData);
        setFilteredList(formattedData);
      } catch (error) {
        console.error("Error fetching customers:", error);
        setIsError("ເກີດຂໍ້ຜິດພາດໃນການໂຫລດຂໍ້ມູນ (Error loading data).");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  // 2. Filter Search Logic
  useEffect(() => {
    const filtered = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredList(filtered);
  }, [searchTerm, customers]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        fontFamily: "'Inter', 'Noto Sans Lao', sans-serif",
        padding: "40px",
      }}
    >
      {/* DIRECTORY HEADER */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "800",
              color: theme.dark,
              margin: 0,
            }}
          >
            Customer Directory
          </h1>
          <p style={{ color: theme.slate, marginTop: "5px" }}>
            Manage and review all registered bank clients from API
          </p>
        </div>

        <button
          style={{
            background: theme.yellow,
            color: theme.dark,
            border: "none",
            padding: "12px 24px",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 12px rgba(255, 215, 0, 0.3)",
            transition: "0.2s",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.transform = "translateY(-2px)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
          <span style={{ fontSize: "1.2rem" }}>+</span> Create New Customer
        </button>
      </div>

      {/* FILTERS & SEARCH */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto 20px auto",
          background: theme.white,
          padding: "15px 25px",
          borderRadius: "12px",
          border: `1px solid ${theme.border}`,
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
          <span style={{ marginRight: "10px", opacity: 0.5 }}>🔍</span>
          <input
            type="text"
            placeholder="Search by Name, CIF ID, or Email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              border: "none",
              outline: "none",
              fontSize: "1rem",
            }}
          />
        </div>
        <div style={{ color: theme.slate, fontSize: "0.9rem" }}>
          Total Customers: <strong>{filteredList.length}</strong>
        </div>
      </div>

      {/* ERROR & LOADING STATES */}
      {isLoading && (
        <div style={{ textAlign: "center", padding: "2rem" }}>
          ກໍາລັງໂຫລດຂໍ້ມູນ (Loading)...
        </div>
      )}
      {isError && (
        <div style={{ textAlign: "center", color: "red", padding: "2rem" }}>
          {isError}
        </div>
      )}

      {/* CUSTOMER TABLE */}
      {!isLoading && !isError && (
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            background: theme.white,
            borderRadius: "16px",
            border: `1px solid ${theme.border}`,
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.03)",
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
              <tr style={{ background: "#F1F5F9" }}>
                <th style={thStyle(theme)}>CIF Number</th>
                <th style={thStyle(theme)}>Full Name</th>
                <th style={thStyle(theme)}>Type</th>
                <th style={thStyle(theme)}>Contact & Email</th>
                <th style={thStyle(theme)}>Residential Address</th>
                <th style={thStyle(theme)}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((customer) => (
                <tr
                  key={customer.id}
                  style={{
                    borderBottom: `1px solid ${theme.border}`,
                    transition: "0.2s",
                  }}
                >
                  <td style={tdStyle}>
                    <strong>{customer.id}</strong>
                  </td>
                  <td style={tdStyle}>{customer.name}</td>
                  <td style={tdStyle}>
                    <span style={badgeStyle(customer.type)}>
                      {customer.type}
                    </span>
                  </td>
                  <td style={tdStyle}>
                    <div style={{ fontSize: "0.9rem" }}>{customer.contact}</div>
                    <div style={{ fontSize: "0.8rem", color: theme.slate }}>
                      {customer.email}
                    </div>
                  </td>
                  <td
                    style={{
                      ...tdStyle,
                      fontSize: "0.85rem",
                      color: theme.slate,
                    }}
                  >
                    {customer.address}
                  </td>
                  <td style={tdStyle}>
                    <Link
                      to={`/users/${customer.id.split("-").pop()}`} // Extract numeric ID for link
                      style={{
                        textDecoration: "none",
                        color: "#3B82F6",
                        fontWeight: "600",
                      }}
                    >
                      View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredList.length === 0 && (
            <div
              style={{
                padding: "40px",
                textAlign: "center",
                color: theme.slate,
              }}
            >
              No customers found matching your criteria.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// --- STYLES ---
const thStyle = (theme) => ({
  padding: "18px 20px",
  fontSize: "0.85rem",
  fontWeight: "700",
  textTransform: "uppercase",
  color: theme.slate,
  letterSpacing: "0.5px",
});

const tdStyle = { padding: "18px 20px", fontSize: "0.95rem" };

const badgeStyle = (type) => {
  let bg = "#E2E8F0";
  let color = "#475569";
  if (type === "Retail") {
    bg = "#DBEAFE";
    color = "#1E40AF";
  }
  if (type === "Corporate") {
    bg = "#FEF9C3";
    color = "#854D0E";
  }
  if (type === "SME") {
    bg = "#DCFCE7";
    color = "#166534";
  }

  return {
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "0.75rem",
    fontWeight: "700",
    background: bg,
    color: color,
  };
};

export default CustomerDirectory;
