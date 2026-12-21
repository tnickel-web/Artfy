import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import PrivacyPage from "./PrivacyPage.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PrivacyPage />
  </StrictMode>,
);
