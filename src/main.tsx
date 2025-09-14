import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { HashRouter } from "react-router-dom"; // ✅ must be HashRouter

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter basename="/Studymate-Ai/"> {/* ✅ wrap your app in HashRouter */}
      <App />
    </HashRouter>
  </React.StrictMode>
);
