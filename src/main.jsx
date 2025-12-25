import React from "react"; // ✅ THIS WAS MISSING
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import Name from "./Name";
import Heart from "./Heart";
import Password from "./Password";
import Sorry from "./Sorry";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/name" element={<Name />} />
        <Route path="/love-story" element={<Heart />} />
        <Route path="/password" element={<Password />} />
        <Route path="/sorry" element={<Sorry />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
