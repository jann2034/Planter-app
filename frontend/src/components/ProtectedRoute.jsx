import { Navigate } from "react-router-dom";
import userApi from "../services/userApi";

function ProtectedRoute({ children }) {
    const token = localStorage.getItem("token");
    console.log(token);
    if (!token || userApi.isTokenExpired(token)) {
        userApi.logoutUser(); // clear token if expired
        return <Navigate to="/login" replace />;
    }
    return children;
}

export default ProtectedRoute;