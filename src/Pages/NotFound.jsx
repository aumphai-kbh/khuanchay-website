import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);

  const theme = {
    yellow: "#FFD700",
    dark: "#0F172A",
    slate: "#64748B",
    white: "#FFFFFF",
    accent: "rgba(255, 215, 0, 0.1)",
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    const redirect = setTimeout(() => {
      navigate("/", { replace: true });
    }, 5000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [navigate]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: `radial-gradient(circle at center, #1e293b 0%, ${theme.dark} 100%)`,
        color: theme.white,
        fontFamily: "'Inter', sans-serif",
        textAlign: "center",
        padding: "20px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Decorative Banking Vault Circle */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          border: `2px dashed ${theme.accent}`,
          borderRadius: "50%",
          animation: "spin 60s linear infinite",
          zIndex: 0,
        }}
      />

      <div style={{ zIndex: 1 }}>
        <h1
          style={{
            fontSize: "12rem",
            fontWeight: "900",
            margin: 0,
            lineHeight: "1",
            background: `linear-gradient(180deg, ${theme.yellow} 0%, #b8860b 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            dropShadow: "0 10px 20px rgba(0,0,0,0.5)",
          }}
        >
          404
        </h1>

        <h2 style={{ fontSize: "2rem", marginTop: "-10px", fontWeight: "700" }}>
          Access Restricted
        </h2>

        <p
          style={{
            fontSize: "1.1rem",
            color: theme.slate,
            maxWidth: "450px",
            margin: "20px auto",
            lineHeight: "1.6",
          }}
        >
          The secure pathway you are looking for does not exist or has been
          moved to a different branch.
        </p>

        <div
          style={{
            marginTop: "30px",
            padding: "15px 30px",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "12px",
            border: "1px solid rgba(255,255,255,0.05)",
            display: "inline-block",
          }}
        >
          <p style={{ margin: 0, fontSize: "0.9rem", color: theme.yellow }}>
            System redirecting to Secure Dashboard in{" "}
            <strong>{countdown}s</strong>
          </p>
        </div>

        <div style={{ marginTop: "40px" }}>
          <button
            onClick={() => navigate("/", { replace: true })}
            style={{
              padding: "16px 45px",
              fontSize: "1rem",
              fontWeight: "700",
              color: theme.dark,
              background: theme.yellow,
              border: "none",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 10px 25px rgba(255, 215, 0, 0.2)",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.transform = "translateY(-3px)")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.transform = "translateY(0)")
            }
          >
            Return to Headquarters
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default NotFound;
