import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from 'react-router-dom'; // Додано для маршрутизації
import App from "./App";
import "./App.css"; // Імпорт глобальних стилів Todo App

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <BrowserRouter> {}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);