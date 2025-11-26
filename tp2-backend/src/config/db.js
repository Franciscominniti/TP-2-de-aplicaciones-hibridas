import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Carga .env desde la raíz del proyecto (al lado de package.json)
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    console.log("🔍 MONGODB_URI:", uri ? uri.replace(/:(.*?)@/, ":*****@") : "NO CARGADA");
    if (!uri) throw new Error("Falta la variable MONGODB_URI en .env");

    await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
    console.log("🗄️  Conectado a MongoDB Atlas");
  } catch (error) {
    console.error("❌ Error al conectar con MongoDB:", error.message);
    process.exit(1);
  }
};
