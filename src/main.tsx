import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import DumbbellCursor from "./components/dumbell";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DumbbellCursor />
    <App />
  </StrictMode>,
);
