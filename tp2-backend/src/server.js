import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js"; 
import proyectoRoutes from "./routes/proyecto.routes.js";
import tareaRoutes from "./routes/tarea.routes.js"; // si ya creaste este archivo
import productosRoutes from "./routes/product.routes.js"
import comentarioRoutes from "./routes/comentario.routes.js";
const app = express();

// Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

// Rutas principales
app.use("/api/auth", authRoutes); // las rutas de registro/login
app.use("/api/productos", productosRoutes)
app.get("/", (_req, res) => res.send("Servidor funcionando 🚀"));
app.use("/api/proyectos", proyectoRoutes);
app.use("/api/tareas", tareaRoutes);
app.use("/api/comentarios", comentarioRoutes);


// Puerto
const PORT = process.env.PORT || 4000;

// Conectar a la base y levantar el servidor
(async () => {
  await connectDB(); // cuando Atlas funcione, se conectará acá
  app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
})();

