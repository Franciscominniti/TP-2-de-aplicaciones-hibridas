// src/components/ProtectedRoute.jsx
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loadingUser } = useContext(AuthContext);

  // Si está cargando el usuario, mostramos un texto
  if (loadingUser) return <p>Cargando usuario...</p>;

  // Si NO está autenticado, redirigimos al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si está autenticado, mostramos el contenido
  return children;
};

export default ProtectedRoute;
