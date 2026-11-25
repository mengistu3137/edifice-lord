import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App.jsx";
import { setupPwa, redirectToLoginOnLaunch } from "./pwa/registerPwa.js";
import "./index.css";

// Standalone mode: redirect root launch to /login once per session
redirectToLoginOnLaunch();

// Mount React Root
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Register Service Worker and PWA prompt handlers
setupPwa();
