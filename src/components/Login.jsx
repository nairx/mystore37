import React, { useContext } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import App from "../App";
import { AppContext } from "./AppContextProvider";
export default function Login() {
  const [user, setUser] = useState({});
  const {users,setUsers,setCurrentUser} = useContext(AppContext)
  const Navigate = useNavigate();
  const handleLogin = () => {
    const found = users.find(
      (u) => u.email === user.email && u.password === user.password,
    );
    if (found) {
      setCurrentUser(found)
      Navigate("/");
    }
  };
  return (
    <div>
      <h2>Login Form</h2>
      <p>
        <input
          type="text"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="Email"
        />
      </p>
      <p>
        <input
          type="password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="Password"
        />
      </p>
      <button onClick={handleLogin}>Login</button>
      <p>
        <Link to="/register">New User Register Here</Link>
      </p>
    </div>
  );
}
