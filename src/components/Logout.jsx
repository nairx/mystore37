import React, { useContext } from "react";
import { AppContext } from "./AppContextProvider";
import { useNavigate } from "react-router-dom";
export default function Logout() {
  const { setCurrentUser } = useContext(AppContext);
  setCurrentUser({});
  const Navigate = useNavigate();
  Navigate("/login");
  return <div>Logout</div>;
}
