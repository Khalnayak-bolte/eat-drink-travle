// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";

// Apply theme BEFORE app renders (prevents flash)
// Use the same localStorage key 'edt_theme' used elsewhere
(function () {
  try {
    const saved = localStorage.getItem("edt_theme"); // <- unified key
    if (saved === "dark") document.documentElement.classList.add("dark");
    else if (saved === "light") document.documentElement.classList.remove("dark");
    // if no saved value, don't force anything here — App.jsx will pick up prefers-color-scheme on mount
  } catch (e) {
    // ignore on SSR / env without localStorage
  }
})();

import "./styles/theme.css";
import "./index.css";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
