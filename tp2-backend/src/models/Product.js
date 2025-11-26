import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2 },
    description: { type: String, trim: true, default: "" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    active: { type: Boolean, default: true },   // borrado lógico
    // dueño/creador (opcional): req.user.id al crear
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    tags: [{ type: String, trim: true }]
  },
  { timestamps: true }
);

// índice simple para búsquedas por nombre/descripcion
productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
