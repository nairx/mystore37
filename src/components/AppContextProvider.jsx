import React, { useState } from "react";
import { createContext } from "react";
export const AppContext = createContext();
export default function AppContextProvider({ children }) {
  const [users, setUsers] = useState([
    { name: "John", email: "john@gmail.com", password: "1234", role: "admin" },
    { name: "Cathy", email: "cathy@gmail.com", password: "1234", role: "user" },
  ]);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Product 1",
      price: 400,
      desc: "This is the description",
      imgUrl: "1.PNG",
    },
    {
      id: 2,
      name: "Product 2",
      price: 500,
      desc: "This is the description",
      imgUrl: "2.PNG",
    },
    {
      id: 3,
      name: "Product 3",
      price: 240,
      desc: "This is the description",
      imgUrl: "3.PNG",
    },
  ]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [currentUser, setCurrentUser] = useState({});
  const value = {
    users,
    setUsers,
    products,
    setProducts,
    orders,
    setOrders,
    cart,
    setCart,
    currentUser,
    setCurrentUser,
  };
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
