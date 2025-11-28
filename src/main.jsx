import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import AOS from "aos";
import "aos/dist/aos.css";

// Import AppWrapper (UPDATE PATH INI)
import AppWrapper from "./pages/landing/AppWrapper.jsx";

// Pages
import ErrorPage from "./pages/404erorpage.jsx";
import LandingPage from "./pages/landing/landingpage.jsx";
import LoginPage from "./pages/login.jsx";
import RegisterPage from "./pages/register.jsx";
import PemesananPage from "./pages/landing/PemesananPage.jsx";
import BengkelPage from "./pages/landing/BengkelPage.jsx";
import About from "./pages/landing/About.jsx";
import Contact from "./pages/landing/contactpage.jsx";
import CekPesananPage from "./pages/landing/cekPesananPage.jsx";
import PesananSuksesPage from "./pages/landing/pesananSuksesPage.jsx";

// Import admin routes config
import adminRoutes from "./admin/routes/adminRoutes.jsx";

// Inisialisasi AOS
AOS.init({
  duration: 800,
  once: true,
  easing: "ease-in-out",
  offset: 100,
});

// Router dengan AppWrapper sebagai parent
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppWrapper />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "pemesanan",
        element: <PemesananPage />,
      },
      {
        path: "bengkel",
        element: <BengkelPage />,
      },
      {
        path: "tentang-kami",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "cekpesanan",
        element: <CekPesananPage />,
      },
      {
        path: "pesanan/sukses",
        element: <PesananSuksesPage />,
      },
    ],
  },

  // Spread admin routes di sini
  ...adminRoutes,
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
