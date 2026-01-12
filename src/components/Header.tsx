import React from "react";

type Props = {
  darkMode: boolean;
  toggleDarkMode: () => void;
};

export const Header: React.FC<Props> = ({ darkMode, toggleDarkMode }) => {
  return (
    <header
      className={`header ${darkMode ? "dark" : "light"}`}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 30px",
        borderRadius: "12px",
        marginBottom: "20px",
        background: darkMode
          ? "linear-gradient(90deg, #1F2937, #4B5563)"
          : "linear-gradient(90deg, #667eea, #764ba2)",
        color: "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        transition: "all 0.3s ease",
      }}
    >
      <h1 style={{ fontSize: "1.8rem", fontWeight: 700, display: "flex", alignItems: "center", gap: "10px" }}>
        <span role="img" aria-label="notebook">📓</span>
        Notes & Journal App
      </h1>

      <button
        onClick={toggleDarkMode}
        style={{
          background: darkMode ? "#FBBF24" : "#F3F4F6",
          color: darkMode ? "#1F2937" : "#111827",
          border: "none",
          borderRadius: "8px",
          padding: "8px 16px",
          cursor: "pointer",
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: "6px",
          transition: "all 0.3s ease",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        }}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
};
