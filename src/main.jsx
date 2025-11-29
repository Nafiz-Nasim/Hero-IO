import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Router } from "react-router";
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { router } from './Routes/Routes.jsx';

createRoot(document.getElementById('root')).render(
 <RouterProvider router={router} />,
)
