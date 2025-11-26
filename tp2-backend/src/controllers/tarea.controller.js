import {
  crearTarea,
  obtenerTareasPorProyecto,
  obtenerTareaPorId,
  actualizarTarea,
  eliminarTarea,
} from "../services/tarea.service.js";

export const crearTareaController = async (req, res) => {
  try {
    const { titulo, descripcion, fechaLimite, proyectoId } = req.body;

    if (!titulo || !proyectoId) {
      return res
        .status(400)
        .json({ message: "Título y proyectoId son requeridos" });
    }

    const nuevaTarea = await crearTarea({
      titulo,
      descripcion,
      fechaLimite,
      proyecto: proyectoId,
      user: req.user.id,
    });

    res.status(201).json(nuevaTarea);
  } catch (error) {
    console.error("Error al crear tarea:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const listarTareasPorProyectoController = async (req, res) => {
  try {
    const { proyectoId } = req.query;

    if (!proyectoId) {
      return res.status(400).json({ message: "proyectoId es requerido" });
    }

    const tareas = await obtenerTareasPorProyecto(proyectoId, req.user.id);
    res.json(tareas);
  } catch (error) {
    console.error("Error al listar tareas:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const obtenerTareaController = async (req, res) => {
  try {
    const { id } = req.params;
    const tarea = await obtenerTareaPorId(id, req.user.id);

    if (!tarea) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.json(tarea);
  } catch (error) {
    console.error("Error al obtener tarea:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const actualizarTareaController = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, estado, fechaLimite } = req.body;

    const tareaActualizada = await actualizarTarea(id, req.user.id, {
      titulo,
      descripcion,
      estado,
      fechaLimite,
    });

    if (!tareaActualizada) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.json(tareaActualizada);
  } catch (error) {
    console.error("Error al actualizar tarea:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const eliminarTareaController = async (req, res) => {
  try {
    const { id } = req.params;
    const tareaEliminada = await eliminarTarea(id, req.user.id);

    if (!tareaEliminada) {
      return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.json({ message: "Tarea eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar tarea:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
