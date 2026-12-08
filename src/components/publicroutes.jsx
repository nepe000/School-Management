import { useContext } from "react";
import { AuthContext } from "../context/authcontext";
import { Navigate, Outlet } from "react-router-dom"; //componernt , useNavigate is a fucntion
function PublicRoutes() {
  const { isAuthenticated } = useContext(AuthContext);
  return <>{isAuthenticated ? <Navigate to="/dashboard" /> : <Outlet />}</>;
}

export default PublicRoutes;
