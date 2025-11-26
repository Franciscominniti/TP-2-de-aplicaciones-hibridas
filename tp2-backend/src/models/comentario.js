import mongoose from "mongoose";

const comentarioSchema = new mongoose.Schema(
  {
    texto: {
      type: String,
      required: true,
      trim: true,
    },
    tarea: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tarea",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Comentario = mongoose.model("Comentario", comentarioSchema);

export default Comentario;
