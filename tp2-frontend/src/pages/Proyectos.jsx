// src/pages/Proyectos.jsx
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const API_URL = "http://localhost:4000/api";

const Proyectos = () => {
  const { token } = useContext(AuthContext);
  const [proyectos, setProyectos] = useState([]);
  const [form, setForm] = useState({ titulo: "", descripcion: "" });
  const [error, setError] = useState("");
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ titulo: "", descripcion: "" });

const startEditing = (proyecto) => {
  setEditId(proyecto._id);
  setEditForm({
    titulo: proyecto.titulo,
    descripcion: proyecto.descripcion,
  });
};

const saveEdit = async (id) => {
  try {
    const res = await fetch(`${API_URL}/proyectos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(editForm),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Error al editar proyecto");
      return;
    }

    // Actualizar la lista sin recargar
    setProyectos((prev) =>
      prev.map((p) =>
        p._id === id ? { ...p, ...editForm } : p
      )
    );

    setEditId(null);
  } catch (err) {
    console.error(err);
  }
};


  const fetchProyectos = async () => {
    try {
      const res = await fetch(`${API_URL}/proyectos`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        console.error("Error:", data);
        return;
      }

      setProyectos(data);
    } catch (err) {
      console.error("Error al cargar proyectos:", err);
    }
  };

  useEffect(() => {
    fetchProyectos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.titulo || !form.descripcion) {
      setError("Completá título y descripción");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/proyectos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || data.error || "Error al crear proyecto");
        return;
      }

      // Proyecto creado → reset del formulario
      setForm({ titulo: "", descripcion: "" });

      // Recargar lista
      fetchProyectos();
    } catch (err) {
      console.error(err);
      setError("Error al crear proyecto");
    }
  };

  const handleDelete = async (id) => {
    const confirmar = window.confirm(
      "¿Seguro que querés eliminar este proyecto?"
    );
    if (!confirmar) return;

    try {
      const res = await fetch(`${API_URL}/proyectos/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const data = await res.json();
        console.error("Error al eliminar proyecto:", data);
        return;
      }

      // Sacar el proyecto eliminado del estado
      setProyectos((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error al eliminar proyecto:", err);
    }
  };

  return (
    <div>
      <h2>Mis proyectos</h2>

      {/* FORMULARIO PARA CREAR PROYECTO */}
      <form
        onSubmit={handleSubmit}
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
          placeholder="Título del proyecto"
          value={form.titulo}
          onChange={handleChange}
        />

        <textarea
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={handleChange}
        />

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Crear proyecto</button>
      </form>

      <hr />


      {/* LISTA DE PROYECTOS */}
      <ul>
        {proyectos.map((p) => (
          <li key={p._id}>
  {editId === p._id ? (
    <>
      <input
        type="text"
        value={editForm.titulo}
        onChange={(e) =>
          setEditForm({ ...editForm, titulo: e.target.value })
        }
      />
      <textarea
        value={editForm.descripcion}
        onChange={(e) =>
          setEditForm({ ...editForm, descripcion: e.target.value })
        }
      />
      <button onClick={() => saveEdit(p._id)}>Guardar</button>
      <button onClick={() => setEditId(null)}>Cancelar</button>
    </>
  ) : (
    <>
      <strong>{p.titulo}</strong> – {p.descripcion}{" "}
      <Link to={`/proyectos/${p._id}`}>Ver tareas</Link>{" "}
      <button onClick={() => startEditing(p)}>Editar</button>{" "}
      <button onClick={() => handleDelete(p._id)}>Eliminar</button>
    </>
  )}
</li>
        ))}
      </ul>
    </div>
  );
};

export default Proyectos;
