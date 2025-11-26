import mongoose from "mongoose";

const proyectoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true,
    },
    descripcion: {
      type: String,
      required: true,
      trim: true,
    },
    fechaEntrega: {
      type: Date,
    },
    // Relación con el usuario que creó el proyecto
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Cambiá el nombre si tu modelo usuario se llama distinto
      required: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

const Proyecto = mongoose.model("Proyecto", proyectoSchema);

export default Proyecto;
