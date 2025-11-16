import React from "react";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import AOS from "aos";
import "aos/dist/aos.css";

// Pages
import ErrorPage from "./pages/404erorpage.jsx";
import LandingPage from "./pages/landing/landingpage.jsx";
import LoginPage from "./pages/login.jsx";
import RegisterPage from "./pages/register.jsx";
import PemesananPage from "./pages/landing/PemesananPage.jsx";
import BengkelPage from "./pages/landing/BengkelPage.jsx";
import About from "./pages/landing/About.jsx";
import Legalitas from "./pages/landing/Legalitas.jsx";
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

// Router
const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/pemesanan",
    element: <PemesananPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/bengkel",
    element: <BengkelPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/tentang-kami",
    element: <About />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/legalitas",
    element: <Legalitas />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/contact",
    element: <Contact />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/cekpesanan",
    element: <CekPesananPage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "/pesanan/sukses",
    element: <PesananSuksesPage />,
    errorElement: <ErrorPage />,
  },

  // Spread admin routes di sini
  ...adminRoutes,
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
