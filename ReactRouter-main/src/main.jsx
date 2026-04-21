import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import BrowserRouter from React Router
import { BrowserRouter } from "react-router-dom";

// Wrap the App with BrowserRouter to enable routing
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);