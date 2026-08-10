import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import FamilyTree from "../app/family-tree";
import "../app/globals.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("The family tree could not be mounted.");
}

createRoot(root).render(
  <StrictMode>
    <FamilyTree />
  </StrictMode>,
);
