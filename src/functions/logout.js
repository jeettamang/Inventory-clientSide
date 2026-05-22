import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const logOut = () => {
  const navigate = useNavigate();
  const { logOut } = useContext(AuthContext);

  const handleLogOut = () => {
    logOut();
    navigate("/login");
  };
  return handleLogOut;
};
