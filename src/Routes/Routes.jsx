import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "../Pages/Root/Root";
import Home from "../Pages/Home/Home";
import Eerror from "../Pages/Error/Eerror";
import AppPage from "../Pages/AppPage/AppPage";
import Installation from "../Pages/Installation/Installation";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Eerror></Eerror>,
    children: [
      {
        index: true,
        loader:()=> fetch('eightAppData.json'),
        path: "/",
        Component: Home,
      },
      {
        path:'/App',
        Component:AppPage,
      },
      {
        path:'/Installation',
        Component: Installation,
      }
    ],
  },
]);
