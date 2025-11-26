// src/services/comentario.service.js
import Comentario from "../models/comentario.js"; // ajustá el nombre si tu modelo se llama distinto

export const crearComentario = async (data) => {
  const comentario = new Comentario(data);
  return await comentario.save();
};

export const obtenerComentariosPorTarea = async (tareaId, userId) => {
  return await Comentario.find({ tarea: tareaId, user: userId }).sort({
    createdAt: -1,
  });
};

export const eliminarComentario = async (id, userId) => {
  const comentarioEliminado = await Comentario.findOneAndDelete({
    _id: id,
    user: userId,
  });
  return comentarioEliminado;
};
