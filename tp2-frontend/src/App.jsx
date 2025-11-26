// src/App.jsx
import { Routes, Route, Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./context/AuthContext.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Proyectos from "./pages/Proyectos.jsx";
import Tareas from "./pages/Tareas.jsx"; // 👈 NUEVO
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  const { isAuthenticated, logout, user } = useContext(AuthContext);

  return (
    <div>
      <header style={{ padding: "1rem", borderBottom: "1px solid #444" }}>
        <nav
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link to="/">Inicio</Link>
            {!isAuthenticated && (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Registro</Link>
              </>
            )}
            {isAuthenticated && <Link to="/proyectos">Mis proyectos</Link>}
          </div>

          {isAuthenticated && (
            <div
              style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
            >
              <span>Hola, {user?.name || user?.email}</span>
              <button onClick={logout}>Cerrar sesión</button>
            </div>
          )}
        </nav>
      </header>

      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route
            path="/"
            element={<p>Bienvenido al TP2 de Aplicaciones Híbridas</p>}
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/proyectos"
            element={
              <ProtectedRoute>
                <Proyectos />
              </ProtectedRoute>
            }
          />

          {/* LA NUEVA RUTA PARA VER TAREAS DE UN PROYECTO */}
          <Route
            path="/proyectos/:id"
            element={
              <ProtectedRoute>
                <Tareas />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
