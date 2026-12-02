import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/authcontext";
import { Outlet } from "react-router-dom";

function ProtectedRoutes() {
  const auth = useContext(AuthContext);
  const { isAuthenticated } = auth;
  return (
    <>{isAuthenticated === true ? <Outlet /> : <Navigate to="/login" />}</>
  );
}

export default ProtectedRoutes;
