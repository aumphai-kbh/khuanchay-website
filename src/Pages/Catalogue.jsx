import React, { useState } from "react";

const Catalogue = () => {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const theme = {
    yellow: "#FFD700",
    dark: "#2D3436",
    gray: "#636E72",
    white: "#FFFFFF",
    bg: "#F8F9FA",
    border: "#E1E4E8",
  };

  const products = [
    {
      id: 1,
      type: "deposit",
      name: "Fixed Deposit Account",
      rate: "Up to 7.5% p.a.",
      description:
        "Secure growth for your savings with high-yield fixed terms.",
      icon: "💰",
    },
    {
      id: 2,
      type: "credit",
      name: "Platinum Credit Card",
      rate: "0% Installments",
      description: "Exclusive lifestyle rewards and global travel insurance.",
      icon: "💳",
    },
    {
      id: 3,
      type: "deposit",
      name: "Savings Plus",
      rate: "2.1% p.a.",
      description: "Flexible daily interest with no withdrawal restrictions.",
      icon: "🏦",
    },
    {
      id: 4,
      type: "credit",
      name: "Personal Express Loan",
      rate: "From 9.9% p.a.",
      description: "Quick approval for your personal financial needs.",
      icon: "🚀",
    },
    {
      id: 5,
      type: "deposit",
      name: "Junior Saver",
      rate: "3.5% p.a.",
      description: "Start your children's financial journey early.",
      icon: "👶",
    },
    {
      id: 6,
      type: "credit",
      name: "Home Mortgage",
      rate: "Fixed for 3 Years",
      description: "Long-term solutions for your dream property.",
      icon: "🏠",
    },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesFilter = filter === "all" || p.type === filter;
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.bg,
        fontFamily: "'Inter', sans-serif",
        padding: "60px 20px",
      }}
    >
      {/* HEADER & SEARCH */}
      <header
        style={{
          maxWidth: "1100px",
          margin: "0 auto 50px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "800",
            color: theme.dark,
            marginBottom: "15px",
          }}
        >
          Product Catalogue
        </h1>
        <p style={{ color: theme.gray, marginBottom: "30px" }}>
          Explore our range of Deposit and Credit solutions
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            marginBottom: "30px",
            flexWrap: "wrap",
          }}
        >
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchStyle(theme)}
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={selectStyle(theme)}
          >
            <option value="all">All Categories</option>
            <option value="deposit">Deposit Products</option>
            <option value="credit">Credit Products</option>
          </select>
        </div>
      </header>

      {/* PRODUCT GRID */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "25px",
        }}
      >
        {filteredProducts.map((p) => (
          <div key={p.id} style={cardStyle(theme)}>
            <div style={iconBoxStyle(theme, p.type)}>{p.icon}</div>
            <div style={{ marginBottom: "15px" }}>
              <span style={badgeStyle(p.type)}>{p.type.toUpperCase()}</span>
              <h3 style={{ margin: "10px 0 5px 0", fontSize: "1.2rem" }}>
                {p.name}
              </h3>
              <p
                style={{
                  color: "#27ae60",
                  fontWeight: "700",
                  fontSize: "0.9rem",
                }}
              >
                {p.rate}
              </p>
            </div>
            <p
              style={{
                fontSize: "0.9rem",
                color: theme.gray,
                lineHeight: "1.6",
                flexGrow: 1,
              }}
            >
              {p.description}
            </p>
            <button style={actionButtonStyle(theme)}>Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- STYLES ---

const cardStyle = (theme) => ({
  background: theme.white,
  borderRadius: "20px",
  padding: "30px",
  border: `1px solid ${theme.border}`,
  display: "flex",
  flexDirection: "column",
  transition: "all 0.3s ease",
  boxShadow: "0 4px 15px rgba(0,0,0,0.03)",
  cursor: "default",
  ":hover": { transform: "translateY(-5px)" },
});

const iconBoxStyle = (theme, type) => ({
  width: "60px",
  height: "60px",
  borderRadius: "15px",
  background: type === "deposit" ? "#FFFDE7" : "#F3E5F5",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "30px",
  marginBottom: "20px",
});

const badgeStyle = (type) => ({
  fontSize: "10px",
  fontWeight: "800",
  padding: "4px 8px",
  borderRadius: "5px",
  background: type === "deposit" ? "#FFD700" : "#2D3436",
  color: type === "deposit" ? "#2D3436" : "#FFFFFF",
});

const searchStyle = (theme) => ({
  padding: "12px 20px",
  borderRadius: "30px",
  border: `1px solid ${theme.border}`,
  width: "300px",
  outline: "none",
  fontSize: "15px",
});

const selectStyle = (theme) => ({
  padding: "12px 20px",
  borderRadius: "30px",
  border: `1px solid ${theme.border}`,
  outline: "none",
  cursor: "pointer",
  fontSize: "15px",
});

const actionButtonStyle = (theme) => ({
  marginTop: "20px",
  padding: "12px",
  background: theme.yellow,
  border: "none",
  borderRadius: "10px",
  fontWeight: "700",
  color: theme.dark,
  cursor: "pointer",
  transition: "0.2s",
});

export default Catalogue;
