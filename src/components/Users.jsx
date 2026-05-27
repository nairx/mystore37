import React, { useContext, useState } from "react";
import { AppContext } from "./AppContextProvider";
export default function Users() {
  const { users, setUsers } = useContext(AppContext);
  const [user, setUser] = useState({});
  const handleDelete = (email) => {
    setUsers(users.filter((user) => user.email !== email));
  };
  const handleAdd = () => {
    setUsers([...users, user]);
  };
  return (
    <div>
      <p>
        <input
          type="text"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setUser({ ...user, role: e.target.value })}
        />
        <button onClick={handleAdd}>Add</button>
      </p>
      {users &&
        users.map((user) => (
          <li>
            {user.name}-{user.email}-{user.role}-
            <button onClick={() => handleDelete(user.email)}>Delete</button>
          </li>
        ))}
    </div>
  );
}
