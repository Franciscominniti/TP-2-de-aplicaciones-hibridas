// src/pages/Tareas.jsx
import { useContext, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const API_URL = "http://localhost:4000/api";

const Tareas = () => {
  const { id: proyectoId } = useParams();
  const { token } = useContext(AuthContext);

  const [tareas, setTareas] = useState([]);
  const [formTarea, setFormTarea] = useState({ titulo: "", descripcion: "" });
  const [errorTarea, setErrorTarea] = useState("");

  // Comentarios
  const [comentariosPorTarea, setComentariosPorTarea] = useState({});
  const [nuevoComentario, setNuevoComentario] = useState({});

  // Edición de tareas
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ titulo: "", descripcion: "" });

  // Traer tareas del proyecto
  const fetchTareas = async () => {
    try {
      const res = await fetch(`${API_URL}/tareas?proyectoId=${proyectoId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Error:", data);
        return;
      }

      setTareas(data);
    } catch (err) {
      console.error("Error al cargar tareas:", err);
    }
  };

  // Traer comentarios de una tarea
  const fetchComentarios = async (tareaId) => {
    try {
      const res = await fetch(`${API_URL}/comentarios?tareaId=${tareaId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) {
        console.error("Error al cargar comentarios:", data);
        return;
      }

      setComentariosPorTarea((prev) => ({
        ...prev,
        [tareaId]: data,
      }));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTareas();
  }, [proyectoId]);

  // Crear TAREA
  const handleChangeTarea = (e) => {
    setFormTarea({ ...formTarea, [e.target.name]: e.target.value });
  };

  const handleSubmitTarea = async (e) => {
    e.preventDefault();
    setErrorTarea("");

    if (!formTarea.titulo) {
      setErrorTarea("El título de la tarea es obligatorio");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/tareas`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formTarea,
          proyectoId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorTarea(data.message || "Error al crear tarea");
        return;
      }

      setFormTarea({ titulo: "", descripcion: "" });
      fetchTareas();
    } catch (err) {
      console.error("Error al crear tarea:", err);
      setErrorTarea("Error al crear tarea");
    }
  };

  // ELIMINAR TAREA
  const handleDeleteTarea = async (tareaId) => {
    const confirmar = window.confirm(
      "¿Seguro que querés eliminar esta tarea?"
    );
    if (!confirmar) return;

    try {
      const res = await fetch(`${API_URL}/tareas/${tareaId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Error al eliminar tarea:", data);
        return;
      }

      setTareas((prev) => prev.filter((t) => t._id !== tareaId));
    } catch (err) {
      console.error("Error al eliminar tarea:", err);
    }
  };

  // EDICIÓN DE TAREA
  const startEditingTarea = (tarea) => {
    setEditId(tarea._id);
    setEditForm({
      titulo: tarea.titulo,
      descripcion: tarea.descripcion || "",
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const saveEditTarea = async (tareaId) => {
    if (!editForm.titulo) {
      alert("El título es obligatorio");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/tareas/${tareaId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editForm),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Error al editar tarea:", data);
        alert(data.message || "Error al editar tarea");
        return;
      }

      setTareas((prev) =>
        prev.map((t) =>
          t._id === tareaId ? { ...t, ...editForm } : t
        )
      );

      setEditId(null);
    } catch (err) {
      console.error("Error al editar tarea:", err);
    }
  };

  // Comentarios
  const handleComentarioChange = (tareaId, texto) => {
    setNuevoComentario((prev) => ({
      ...prev,
      [tareaId]: texto,
    }));
  };

  const handleCrearComentario = async (tareaId) => {
    const texto = nuevoComentario[tareaId];

    if (!texto) return;

    try {
      const res = await fetch(`${API_URL}/comentarios`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          texto,
          tareaId,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Error al crear comentario:", data);
        return;
      }

      setNuevoComentario((prev) => ({
        ...prev,
        [tareaId]: "",
      }));

      fetchComentarios(tareaId);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Tareas del proyecto</h2>

      <p>
        <Link to="/proyectos">← Volver a proyectos</Link>
      </p>

      {/* Crear tarea */}
      <form
        onSubmit={handleSubmitTarea}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          maxWidth: "400px",
        }}
      >
        <input
          type="text"
          name="titulo"
          placeholder="Título de la tarea"
          value={formTarea.titulo}
          onChange={handleChangeTarea}
        />
        <textarea
          name="descripcion"
          placeholder="Descripción de la tarea"
          value={formTarea.descripcion}
          onChange={handleChangeTarea}
        />

        {errorTarea && <p style={{ color: "red" }}>{errorTarea}</p>}

        <button type="submit">Crear tarea</button>
      </form>

      <hr />

      {/* Lista de tareas */}
      <ul>
        {tareas.map((t) => (
          <li key={t._id} style={{ marginBottom: "1rem" }}>
            {/* Modo edición o modo lectura */}
            {editId === t._id ? (
              <div>
                <input
                  type="text"
                  name="titulo"
                  value={editForm.titulo}
                  onChange={handleEditChange}
                  placeholder="Título"
                />
                <textarea
                  name="descripcion"
                  value={editForm.descripcion}
                  onChange={handleEditChange}
                  placeholder="Descripción"
                />
                <button onClick={() => saveEditTarea(t._id)}>Guardar</button>
                <button onClick={() => setEditId(null)}>Cancelar</button>
              </div>
            ) : (
              <>
                <strong>{t.titulo}</strong> – {t.descripcion}
                <div style={{ marginTop: "0.5rem" }}>
                  <button onClick={() => fetchComentarios(t._id)}>
                    Ver comentarios
                  </button>{" "}
                  <button onClick={() => startEditingTarea(t)}>Editar</button>{" "}
                  <button onClick={() => handleDeleteTarea(t._id)}>
                    Eliminar
                  </button>
                </div>
              </>
            )}

            {/* Comentarios */}
            <div style={{ marginTop: "0.5rem" }}>
              <ul>
                {(comentariosPorTarea[t._id] || []).map((c) => (
                  <li key={c._id}>{c.texto}</li>
                ))}
              </ul>

              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input
                  type="text"
                  placeholder="Escribí un comentario"
                  value={nuevoComentario[t._id] || ""}
                  onChange={(e) =>
                    handleComentarioChange(t._id, e.target.value)
                  }
                />
                <button onClick={() => handleCrearComentario(t._id)}>
                  Agregar
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tareas;
