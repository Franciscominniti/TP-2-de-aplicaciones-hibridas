// src/controllers/comentario.controller.js
import {
  crearComentario,
  obtenerComentariosPorTarea,
  eliminarComentario,
} from "../services/comentario.service.js";

export const crearComentarioController = async (req, res) => {
  try {
    const { texto, tareaId } = req.body;

    if (!texto || !tareaId) {
      return res
        .status(400)
        .json({ message: "Texto y tareaId son requeridos" });
    }

    const nuevoComentario = await crearComentario({
      texto,
      tarea: tareaId,
      user: req.user.id,
    });

    res.status(201).json(nuevoComentario);
  } catch (error) {
    console.error("Error al crear comentario:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const listarComentariosPorTareaController = async (req, res) => {
  try {
    const { tareaId } = req.query;

    if (!tareaId) {
      return res.status(400).json({ message: "tareaId es requerido" });
    }

    const comentarios = await obtenerComentariosPorTarea(
      tareaId,
      req.user.id
    );
    res.json(comentarios);
  } catch (error) {
    console.error("Error al listar comentarios:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const eliminarComentarioController = async (req, res) => {
  try {
    const { id } = req.params;
    const comentarioEliminado = await eliminarComentario(id, req.user.id);

    if (!comentarioEliminado) {
      return res.status(404).json({ message: "Comentario no encontrado" });
    }

    res.json({ message: "Comentario eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar comentario:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
