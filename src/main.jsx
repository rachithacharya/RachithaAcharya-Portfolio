import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// ── Google Analytics GA4 ──
import ReactGA from "react-ga4";
ReactGA.initialize("G-RJ4Y1E9BEV");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
