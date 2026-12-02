// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { HelmetProvider } from "react-helmet-async";

import App from "./App.jsx";
import Inicio from "./pages/Inicio.jsx";

// El router conserva la página actual mientras descarga la siguiente ruta.
const lazyPage = (load) => async () => ({ Component: (await load()).default });

import "./styles.css";

/* =====================================================
   🍎 Detectar dispositivos Apple (iPhone / iPad)
   ===================================================== */
(function detectApple() {
  const isApple =
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

  if (isApple) document.documentElement.classList.add("is-apple");
})();

/* =====================================================
   🌐 Router (mínimo)
   ===================================================== */
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Inicio /> },

      { path: "niveles/primaria", lazy: lazyPage(() => import("./pages/niveles-educativos/Primaria.jsx")) },
      { path: "niveles/secundaria", lazy: lazyPage(() => import("./pages/niveles-educativos/Secundaria.jsx")) },
      { path: "niveles", lazy: lazyPage(() => import("./pages/niveles-educativos/NivelesEscolares.jsx")) },

      { path: "inscripciones/primaria", lazy: lazyPage(() => import("./pages/inscripciones/Ins-primaria.jsx")) },
      { path: "inscripciones/secundaria", lazy: lazyPage(() => import("./pages/inscripciones/Ins-secundaria.jsx")) },
      { path: "inscripciones", lazy: lazyPage(() => import("./pages/inscripciones/Inscripciones.jsx")) },

      { path: "contacto", lazy: lazyPage(() => import("./pages/Contacto.jsx")) },
      { path: "calendario", lazy: lazyPage(() => import("./pages/Calendario.jsx")) },

      { path: "vida-colonial", lazy: lazyPage(() => import("./pages/vida-colonial/VidaCol.jsx")) },
      { path: "vida-colonial/eventos", lazy: lazyPage(() => import("./pages/vida-colonial/Eventos.jsx")) },
      { path: "vida-colonial/galeria", lazy: lazyPage(() => import("./pages/vida-colonial/Galeria.jsx")) },
      { path: "vida-colonial/extracurriculares", lazy: lazyPage(() => import("./pages/vida-colonial/Extracurriculares.jsx")) },
      { path: "vida-colonial/otros-servicios", lazy: lazyPage(() => import("./pages/vida-colonial/otros-servicios.jsx")) },

      { path: "conocenos/mision-vision", lazy: lazyPage(() => import("./pages/conocenos/MisionVision.jsx")) },
      { path: "conocenos/valores", lazy: lazyPage(() => import("./pages/conocenos/Valores.jsx")) },
      { path: "conocenos/otros-campus", lazy: lazyPage(() => import("./pages/conocenos/Campus.jsx")) },
      { path: "conocenos/modelo-educativo", lazy: lazyPage(() => import("./pages/conocenos/Modelo.jsx")) },
      { path: "conocenos/clave-de-centro-de-trabajo", lazy: lazyPage(() => import("./pages/conocenos/CCT.jsx")) },
      { path: "conocenos", lazy: lazyPage(() => import("./pages/conocenos/Conocenos.jsx")) },

      { path: "*", lazy: lazyPage(() => import("./pages/NotFound.jsx")) },
    ],
  },
]);

/* =====================================================
   🚀 Render
   ===================================================== */
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
     <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  </React.StrictMode>
);
