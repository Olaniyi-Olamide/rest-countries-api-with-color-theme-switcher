import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { CountriesProvider } from "./context/CountriesContext.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CountriesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CountriesProvider>
  </StrictMode>
);
