// ProtectedRoute: Only logged-in admins can open the pages inside it. Others go to the Login page.
import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../../store/useAuth";
import ROUTER from "../../../constants/router";

const ProtectedRoute = () => {
  const isLoggedIn = useAuth((state) => state.isLoggedIn);
  return isLoggedIn ? <Outlet /> : <Navigate to={ROUTER.LOGIN} replace />;
};

export default ProtectedRoute;
