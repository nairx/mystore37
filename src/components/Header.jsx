import React, { useContext } from "react";
import "./Header.css";
import { AppContext } from "./AppContextProvider";
import { Link } from "react-router-dom";
export default function Header() {
  const { currentUser } = useContext(AppContext);
  return (
    <div className="header">
      <div>My Store</div>

      <div className="nav-link">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="cart">Cart</Link>
        </li>
        <li>
          <Link to="order">Order</Link>
        </li>
{currentUser?.role === "admin" && (
          <li>
            <Link to="admin">Admin</Link>
          </li>
        )}

        {currentUser?.email ? (
          <li>
            <Link to="logout">Logout</Link>
          </li>
        ) : (
          <li>
            <Link to="login">Login</Link>
          </li>
        )}

        
      </div>
    </div>
  );
}
