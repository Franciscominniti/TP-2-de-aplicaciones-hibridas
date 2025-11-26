import Tarea from "../models/tarea.js";

export const crearTarea = async (data) => {
  const tarea = new Tarea(data);
  return await tarea.save();
};

export const obtenerTareasPorProyecto = async (proyectoId, userId) => {
  return await Tarea.find({ proyecto: proyectoId, user: userId }).sort({
    createdAt: -1,
  });
};

export const obtenerTareaPorId = async (id, userId) => {
  return await Tarea.findOne({ _id: id, user: userId }).populate("proyecto");
};

export const actualizarTarea = async (id, userId, data) => {
  const tareaActualizada = await Tarea.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: data },
    { new: true }
  );
  return tareaActualizada;
};

export const eliminarTarea = async (id, userId) => {
  const tareaEliminada = await Tarea.findOneAndDelete({
    _id: id,
    user: userId,
  });
  return tareaEliminada;
};
