import Proyecto from "../models/Proyecto.js";

export const crearProyecto = async (data) => {
  const proyecto = new Proyecto(data);
  return await proyecto.save();
};

export const obtenerProyectosPorUsuario = async (userId) => {
  return await Proyecto.find({ user: userId }).sort({ createdAt: -1 });
};

export const obtenerProyectoPorId = async (id, userId) => {
  // Buscamos que el proyecto sea del usuario logueado
  return await Proyecto.findOne({ _id: id, user: userId });
};

export const actualizarProyecto = async (id, userId, data) => {
  const proyectoActualizado = await Proyecto.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: data },
    { new: true }
  );
  return proyectoActualizado;
};

export const eliminarProyecto = async (id, userId) => {
  const proyectoEliminado = await Proyecto.findOneAndDelete({
    _id: id,
    user: userId,
  });
  return proyectoEliminado;
};
