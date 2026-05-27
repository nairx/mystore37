import React from "react";
import { Link, Outlet } from "react-router-dom";
export default function AdminLayout() {
  return (
    <div>
      <h3>Admin Page</h3>
      <Link to="/admin">Users</Link>-
       <Link to="/admin/products">Products</Link>-
        <Link to="/admin/orders">Orders</Link>

      <Outlet />
    </div>
  );
}
