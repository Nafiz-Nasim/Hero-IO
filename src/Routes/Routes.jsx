
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "../Pages/Root/Root";

 export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement:
  },
]);