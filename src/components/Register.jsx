import React from "react";
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { AppContext } from "../App";
import { AppContext } from "./AppContextProvider";
export default function Register() {
  const [user, setUser] = useState({});
  const { users, setUsers } = useContext(AppContext);
  const Navigate = useNavigate();
  const handleSubmit = () => {
    setUsers([...users, { ...user, role: "user" }]);
    
    Navigate("/login");
  };
  return (
    <div>
      <h2>Registration Form</h2>

      <div style={{ display: "flex" }}>
        <div>
          <p>
            <input
              type="text"
              onChange={(e) => setUser({ ...user, name: e.target.value })}
              placeholder="Name"
            />
          </p>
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
          <button onClick={handleSubmit}>Submit</button>
        </div>

        <div>
          {/* {users &&
            users.map((user) => (
              <li>
                {user.name}-{user.email}-{user.password}
              </li>
            ))} */}
        </div>
      </div>

      <p>
        <Link to="/login">Existing User Login Here</Link>
      </p>
    </div>
  );
}
