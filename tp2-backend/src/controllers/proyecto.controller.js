import {
  crearProyecto,
  obtenerProyectosPorUsuario,
  obtenerProyectoPorId,
  actualizarProyecto,
  eliminarProyecto,
} from "../services/proyecto.service.js";

export const crearProyectoController = async (req, res) => {
  try {
    const { titulo, descripcion, fechaEntrega } = req.body;

    if (!titulo || !descripcion) {
      return res.status(400).json({ message: "Título y descripción requeridos" });
    }

    const nuevoProyecto = await crearProyecto({
      titulo,
      descripcion,
      fechaEntrega,
      user: req.user.id, // viene del middleware de auth
    });

    res.status(201).json(nuevoProyecto);
  } catch (error) {
    console.error("Error al crear proyecto:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const listarProyectosController = async (req, res) => {
  try {
    const proyectos = await obtenerProyectosPorUsuario(req.user.id);
    res.json(proyectos);
  } catch (error) {
    console.error("Error al listar proyectos:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const obtenerProyectoController = async (req, res) => {
  try {
    const { id } = req.params;
    const proyecto = await obtenerProyectoPorId(id, req.user.id);

    if (!proyecto) {
      return res.status(404).json({ message: "Proyecto no encontrado" });
    }

    res.json(proyecto);
  } catch (error) {
    console.error("Error al obtener proyecto:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const actualizarProyectoController = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, descripcion, fechaEntrega } = req.body;

    const proyectoActualizado = await actualizarProyecto(id, req.user.id, {
      titulo,
      descripcion,
      fechaEntrega,
    });

    if (!proyectoActualizado) {
      return res.status(404).json({ message: "Proyecto no encontrado" });
    }

    res.json(proyectoActualizado);
  } catch (error) {
    console.error("Error al actualizar proyecto:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export const eliminarProyectoController = async (req, res) => {
  try {
    const { id } = req.params;
    const proyectoEliminado = await eliminarProyecto(id, req.user.id);

    if (!proyectoEliminado) {
      return res.status(404).json({ message: "Proyecto no encontrado" });
    }

    res.json({ message: "Proyecto eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar proyecto:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};
