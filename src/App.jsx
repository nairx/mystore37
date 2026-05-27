import React, { useState } from "react";
import RootLayout from "./components/RootLayout";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Order from "./components/Order";
import Login from "./components/Login";
import Register from "./components/Register";
import ErrorPageGlobal from "./components/ErrorPageGlobal";
import ErrorPage from "./components/ErrorPage";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductDetails from "./components/ProductDetails";
import AppContextProvider from "./components/AppContextProvider";
import AdminLayout from "./components/AdminLayout";
import Products from "./components/Products";
import Orders from "./components/Orders";
import Users from "./components/Users";
import Logout from "./components/Logout";
// export const AppContext = createContext();
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPageGlobal />,
    children: [
      { index: true, element: <Product />, errorElement: <ErrorPage /> },
      { path: "productdetails/:id", element: <ProductDetails /> },
      { path: "cart", element: <Cart /> },
      { path: "order", element: <Order /> },
      { path: "login", element: <Login /> },
       { path: "logout", element: <Logout /> },
      { path: "register", element: <Register /> },
      {
        path: "admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <Users /> },
          { path: "products", element: <Products /> },
          { path: "orders", element: <Orders /> },
        ],
      },
    ],
  },
]);
export default function App() {
  return (
    <AppContextProvider>
      <RouterProvider router={router}></RouterProvider>
    </AppContextProvider>
  );
}
