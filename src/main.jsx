import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Categories from "./pages/Categories";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Missing root element. Add <div id="root"></div> to index.html.');
}

createRoot(rootElement).render(
  <StrictMode>
    <Categories />
  </StrictMode>,
);
