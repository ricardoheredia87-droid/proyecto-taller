import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Homepage from "./page/Homepage.jsx";
import MainLayout from "./Layouts/MainLayout.jsx";
import AbautsPage from "./page/AbautsPage.jsx";
import PromocionesPage from "./page/PromocionesPage.jsx";
import NotFoundPage from "./page/NotFoundPage.jsx";
import Servicio from "./page/ServicioPage.jsx";
import Contacto from "./page/ContactoPage.jsx";


const router = createBrowserRouter([
  {
    element:<MainLayout/>,
  
    children:[
      {
        path:"/",
        element:<Homepage/>,
      },
      {
        path:"/Abaut",
        element:<AbautsPage/>,
      }, 
       {
      path:"/promociones",
      element:<PromocionesPage/>,
    },
   {
      path:"/Servicio",
      element:<Servicio/>,
    },
     {
      path:"/Contacto",
      element:<Contacto/>,
    },
    {
      path:"*",
      element:<NotFoundPage/>,
    },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} >
    <App/>
    </RouterProvider>
  </StrictMode>,
);
