import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { initGoogleAnalytics } from "./analytics";
import "./index.css";
import App from "./App";

initGoogleAnalytics();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
