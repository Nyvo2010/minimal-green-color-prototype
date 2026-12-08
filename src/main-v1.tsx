import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import SpecPage from "./SpecPage";
import { DevAgentation } from "./DevAgentation";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SpecPage version="v1" />
    <DevAgentation />
  </StrictMode>
);
