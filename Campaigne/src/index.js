/**
=========================================================
* Argon Dashboard 2 PRO MUI - v3.0.1
=========================================================

* Product Page: https://www.creative-tim.com/product/argon-dashboard-pro-mui
* Copyright 2023 Creative Tim (https://www.creative-tim.com)

Coded by www.creative-tim.com

 =========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
*/

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "App";

// Context Providers
import { ArgonControllerProvider } from "context";
import { AuthProvider } from "context/AuthContext";

// react-perfect-scrollbar component
import PerfectScrollbar from "react-perfect-scrollbar";

// react-perfect-scrollbar styles
import "react-perfect-scrollbar/dist/css/styles.css";

// MSW Mock Server (development only)
if (process.env.NODE_ENV === "development") {
  import("api/mockServer").catch((err) => {
    console.warn("MSW setup failed:", err);
  });
}

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <BrowserRouter>
    <ArgonControllerProvider>
      <AuthProvider>
        <PerfectScrollbar>
          <App />
        </PerfectScrollbar>
      </AuthProvider>
    </ArgonControllerProvider>
  </BrowserRouter>
);
