import React from "react";
import { Outlet, Link, NavLink } from "react-router";

const MainLayout = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  // --- NEW STATE FOR POP-UP ---
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const menuRef = React.useRef(null);

  React.useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "auto";
    document.body.style.backgroundColor = "#ffffff";
    document.documentElement.style.margin = "0";
    document.documentElement.style.padding = "0";

    const root = document.getElementById("root");
    if (root) {
      root.style.margin = "0";
      root.style.padding = "0";
    }

    // Close menu when clicking outside
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // --- THEME COLORS ---
  const theme = {
    primaryYellow: "#FFD700",
    lightYellow: "#FFFDE7",
    white: "#FFFFFF",
    darkText: "#2D3436",
    mutedText: "#636E72",
    border: "#EEEEEE",
    danger: "#FF4757", // Red for logout
  };

  const headerStyle = {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    background: scrolled ? "rgba(255, 255, 255, 0.95)" : theme.primaryYellow,
    backdropFilter: "blur(20px)",
    borderBottom: `1px solid ${scrolled ? theme.border : "transparent"}`,
    transition: "all 0.3s ease",
    boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.08)" : "none",
  };

  const containerStyle = {
    maxWidth: "1400px",
    margin: "0 auto",
    padding: "0.8rem 2rem",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1.5rem",
  };

  const logoSearchWrapper = {
    display: "flex",
    alignItems: "center",
    gap: "2rem",
    flex: "1",
  };

  const searchBoxStyle = {
    display: "flex",
    alignItems: "center",
    background: scrolled ? theme.lightYellow : "rgba(255, 255, 255, 0.4)",
    border: `1px solid ${
      scrolled ? theme.primaryYellow : "rgba(255, 255, 255, 0.3)"
    }`,
    borderRadius: "12px",
    padding: "0.5rem 1rem",
    width: "100%",
    maxWidth: "300px",
    transition: "all 0.3s ease",
  };

  const searchInputStyle = {
    background: "none",
    border: "none",
    color: theme.darkText,
    outline: "none",
    width: "100%",
    fontSize: "0.9rem",
    marginLeft: "0.5rem",
    fontFamily: "'Noto Sans Lao', sans-serif",
  };

  const navStyle = {
    fontFamily:
      "'Noto Sans Lao', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
    flexWrap: "wrap",
  };

  const getNavLinkStyle = (isActive) => ({
    textDecoration: "none",
    color: theme.darkText,
    padding: "0.7rem 1.3rem",
    borderRadius: "10px",
    background: isActive
      ? scrolled
        ? theme.primaryYellow
        : theme.white
      : "transparent",
    fontSize: "0.95rem",
    fontWeight: "700",
    transition: "all 0.3s ease",
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    border: "1px solid transparent",
    boxShadow: isActive ? "0 4px 10px rgba(0,0,0,0.05)" : "none",
  });

  // --- MODIFIED CIRCULAR USER BUTTON STYLE ---
  const userCircleStyle = {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: scrolled ? theme.darkText : theme.white,
    color: scrolled ? theme.white : theme.darkText,
    border: `2px solid ${scrolled ? theme.primaryYellow : "transparent"}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "800",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    marginLeft: "1rem",
    position: "relative",
    padding: 0,
  };

  const popupMenuStyle = {
    position: "absolute",
    top: "55px",
    right: "0",
    background: theme.white,
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
    border: `1px solid ${theme.border}`,
    width: "200px",
    overflow: "hidden",
    zIndex: 1100,
    display: showUserMenu ? "block" : "none",
    textAlign: "left",
  };

  const popupItemStyle = {
    padding: "12px 20px",
    cursor: "pointer",
    fontSize: "0.9rem",
    fontWeight: "600",
    color: theme.darkText,
    transition: "background 0.2s",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "none",
    background: "none",
    width: "100%",
  };

  const footerStyle = {
    fontFamily:
      "'Noto Sans Lao', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    background: theme.lightYellow,
    borderTop: `1px solid ${theme.border}`,
    padding: "4rem 2rem",
    color: theme.darkText,
  };

  return (
    <div
      style={{
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        width: "100%",
        color: theme.darkText,
      }}
    >
      <header style={headerStyle}>
        <div style={containerStyle}>
          <div style={logoSearchWrapper}>
            <NavLink
              to="/"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              <img
                src="https://thumbs.dreamstime.com/b/bank-white-icon-shadow-yellow-background-193902137.jpg"
                alt="Logo"
                style={{ height: "45px", width: "auto", objectFit: "contain" }}
              />
            </NavLink>

            <div
              style={searchBoxStyle}
              onFocusCapture={(e) => {
                e.currentTarget.style.background = theme.white;
                e.currentTarget.style.borderColor = theme.primaryYellow;
                e.currentTarget.style.boxShadow =
                  "0 0 0 3px rgba(255, 215, 0, 0.2)";
              }}
              onBlurCapture={(e) => {
                e.currentTarget.style.background = scrolled
                  ? theme.lightYellow
                  : "rgba(255, 255, 255, 0.4)";
                e.currentTarget.style.borderColor = scrolled
                  ? theme.primaryYellow
                  : "rgba(255, 255, 255, 0.3)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <span style={{ fontSize: "0.9rem", opacity: 0.6 }}>🔍</span>
              <input
                type="text"
                placeholder="Search..."
                style={searchInputStyle}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            <nav style={navStyle}>
              {[
                { path: "/", label: "Customer Information" },
                { path: "/deposit", label: "Deposit" },
                { path: "/credit", label: "Credit" },
                { path: "/ifc", label: "IFC" },
                { path: "/catalogue", label: "Catalogue" },
                { path: "/bankingprocess", label: "Banking Process" },
              ].map((nav) => (
                <NavLink
                  key={nav.path}
                  to={nav.path}
                  className={({ isActive }) => (isActive ? "is-active" : "")}
                  style={({ isActive }) => getNavLinkStyle(isActive)}
                >
                  <span>{nav.label}</span>
                </NavLink>
              ))}
            </nav>

            {/* --- USER INFO CIRCLE AND POPUP --- */}
            <div style={{ position: "relative" }} ref={menuRef}>
              <button
                style={userCircleStyle}
                onClick={() => setShowUserMenu(!showUserMenu)}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.08)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              >
                KC
              </button>

              <div style={popupMenuStyle}>
                <div
                  style={{
                    padding: "15px 20px",
                    borderBottom: `1px solid ${theme.border}`,
                    background: theme.lightYellow,
                  }}
                >
                  <div style={{ fontWeight: "800", fontSize: "0.85rem" }}>
                    Khuanchay Admin
                  </div>
                  <div style={{ fontSize: "0.7rem", color: theme.mutedText }}>
                    admin@khuanchay.com
                  </div>
                </div>
                <button
                  style={popupItemStyle}
                  onMouseEnter={(e) =>
                    (e.target.style.background = theme.lightYellow)
                  }
                  onMouseLeave={(e) => (e.target.style.background = "none")}
                >
                  ⚙️ Manage
                </button>
                <button
                  style={{ ...popupItemStyle, color: theme.danger }}
                  onMouseEnter={(e) => (e.target.style.background = "#fff5f5")}
                  onMouseLeave={(e) => (e.target.style.background = "none")}
                >
                  ↪ Log Out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main style={{ flex: 1, background: theme.white }}>
        <Outlet />
      </main>

      <footer style={footerStyle}>
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "3rem",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: "800",
                marginBottom: "1.5rem",
              }}
            >
              About Us
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.8rem",
                color: theme.mutedText,
                fontSize: "0.95rem",
              }}
            >
              <div>
                🏢 <strong>Khuanchay Core Banking</strong>
              </div>
              <div>📌 Software & Core Banking Provider</div>
              <div>📅 Established: 2025</div>
            </div>
          </div>

          <div>
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: "800",
                marginBottom: "1.5rem",
              }}
            >
              Contact Us
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "0.8rem",
                color: theme.mutedText,
                fontSize: "0.95rem",
              }}
            >
              <div>📧 Khuanchay@gmail.com</div>
              <div>📱 +856 20 58289898</div>
              <div>📍 Vientiane Capital, Laos</div>
            </div>
          </div>
        </div>
        <div
          style={{
            maxWidth: "1400px",
            margin: "3rem auto 0",
            padding: "2rem",
            borderTop: `1px solid ${theme.border}`,
            textAlign: "center",
            color: theme.mutedText,
            fontSize: "0.85rem",
          }}
        >
          © 2026 Khuanchay Bank. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
