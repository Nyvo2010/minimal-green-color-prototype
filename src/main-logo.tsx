import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import LogoPage from "./LogoPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LogoPage />
  </StrictMode>
);
