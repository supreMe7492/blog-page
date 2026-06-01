import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import App from "./components/App";
import View from "./components/View";
import Home from "./components/Home";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />
          <Route path="/view/:id" element={<View />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
