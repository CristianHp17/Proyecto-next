"use client";

import { useState } from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <html lang="es">
      <body
        style={{
          backgroundColor: darkMode ? "#1a1a1a" : "#f5f5f5",
          color: darkMode ? "#f5f5f5" : "#1a1a1a",
          minHeight: "100vh",
        }}
      >
        <button
          style={{ position: "fixed", top: 20, right: 20 }}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌙" : "☀️"}
        </button>
        {children}
      </body>
    </html>
  );
}